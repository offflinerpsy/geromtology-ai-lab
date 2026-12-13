import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { biomarkerFields, calculatePhenoAge, sampleBiomarkers, convertUnits, validateBiomarkers } from '../lib/phenoage.ts';
import { planStudy, studyPower, validateStudy } from '../lib/study-planner.ts';
import { parseCitedAnswer, buildCopilotRequest } from '../lib/evidence-copilot.ts';
import { resolveAIProvider, providerHeaders } from '../lib/ai-provider.ts';

const fixtures=JSON.parse(readFileSync(new URL('./power-fixtures.json',import.meta.url)));
const close=(actual,expected,tolerance=1e-8,label='')=>assert.ok(Math.abs(actual-expected)<=tolerance,`${label} ${actual} differs from ${expected} by ${Math.abs(actual-expected)}`);

test('clinical PhenoAge agrees with independent probability-space fixtures',()=>{
  assert.equal(fixtures.phenoAge.source.version,'3.12.12');
  for(const f of fixtures.phenoAge.fixtures)close(calculatePhenoAge(f.values,'si').phenotypicAge,f.expected,1e-8,f.id);
});
test('unit conversion covers every input and preserves the clinical model',()=>{
  const conventional=convertUnits(sampleBiomarkers,'si','conventional');
  const expected={age:50,albumin:4.4,creatinine:80/88.4,glucose:5.1*18.0182,crp:.1,lymphocytes:32,mcv:90,rdw:13,alp:65,wbc:5.5};
  for(const field of biomarkerFields)close(conventional[field.key],expected[field.key],1e-12,field.key);
  close(calculatePhenoAge(conventional,'conventional').phenotypicAge,calculatePhenoAge(sampleBiomarkers,'si').phenotypicAge);
  const back=convertUnits(conventional,'conventional','si');for(const key of Object.keys(sampleBiomarkers))close(back[key],sampleBiomarkers[key],1e-12,key);
  // 5.5 × 10⁹/L = 5.5 × 10³/µL = 5,500 cells/µL. Lymphocytes remain a percentage.
  const cellsPerMicrolitre=conventional.wbc*1000,lymphocyteFraction=conventional.lymphocytes/100;
  close(cellsPerMicrolitre,5500);close(lymphocyteFraction,.32);close(cellsPerMicrolitre*lymphocyteFraction,1760);
});
test('accepted PhenoAge boundaries remain calculable and NaN propagates without becoming valid',()=>{
  for(const field of biomarkerFields){
    for(const bound of [field.min,field.max]){
      const values={...sampleBiomarkers,[field.key]:bound};
      assert.deepEqual(validateBiomarkers(values,'si'),{},`${field.key} ${bound}`);
      assert.ok(Number.isFinite(calculatePhenoAge(values,'si').phenotypicAge));
    }
    const invalid={...sampleBiomarkers,[field.key]:NaN};
    assert.ok(Number.isNaN(convertUnits(invalid,'si','conventional')[field.key]),field.key);
    assert.ok(validateBiomarkers(invalid,'si')[field.key],field.key);
    assert.throws(()=>calculatePhenoAge(invalid,'si'));
  }
  const maximum=Object.fromEntries(biomarkerFields.map(field=>[field.key,field.max]));
  assert.deepEqual(validateBiomarkers(maximum,'si'),{});assert.ok(Number.isFinite(calculatePhenoAge(maximum,'si').phenotypicAge));
});
test('missing, nonfinite, zero-CRP and impossible percentage inputs are blocked',()=>{
  for(const values of [{...sampleBiomarkers,crp:0},{...sampleBiomarkers,albumin:NaN},{...sampleBiomarkers,age:19},{...sampleBiomarkers,lymphocytes:101},{...sampleBiomarkers,creatinine:Infinity}]){
    assert.ok(Object.keys(validateBiomarkers(values,'si')).length);assert.throws(()=>calculatePhenoAge(values,'si'));
  }
  const missing={...sampleBiomarkers};delete missing.wbc;assert.ok(validateBiomarkers(missing,'si').wbc);
});
test('noncentral t power agrees with independent SciPy distribution fixtures',()=>{
  assert.equal(fixtures.power.source.version,'1.18.1');
  for(const f of fixtures.power.fixtures)close(studyPower(f.nA,f.nB,f.effect,f.alpha),f.expected,2e-5,f.id);
});
test('independent sample-size fixtures include allocation, integer minimality and dropout',()=>{
  for(const f of fixtures.sampleSize.fixtures){
    const plan=planStudy({difference:f.effect,sd:1,alpha:f.alpha,power:f.targetPower,ratio:f.ratio,dropout:f.dropout});
    assert.equal(plan.nA,f.nA,f.id);assert.equal(plan.nB,f.nB,f.id);
    assert.equal(plan.recruitA,f.recruitA,f.id);assert.equal(plan.recruitB,f.recruitB,f.id);
    assert.equal(plan.recruitTotal,f.recruitA+f.recruitB,f.id);close(plan.achievedPower,f.achievedPower,2e-5,f.id);
    const previousB=Math.max(2,Math.ceil((f.nA-1)*f.ratio));
    assert.ok(studyPower(f.nA-1,previousB,f.effect,f.alpha)<f.targetPower,`${f.id} is not minimal`);
  }
});
test('study validation accepts documented boundaries and rejects every nonfinite assumption',()=>{
  const v={difference:5,sd:10,alpha:.05,power:.8,ratio:1,dropout:0};
  for(const change of [{difference:.2},{difference:50},{alpha:.001},{alpha:.1},{power:.5},{power:.99},{ratio:.25},{ratio:4},{dropout:0},{dropout:.5}])assert.equal(validateStudy({...v,...change}),'',JSON.stringify(change));
  for(const key of Object.keys(v))for(const value of [NaN,Infinity,-Infinity]){
    assert.ok(validateStudy({...v,[key]:value}),`${key} ${value}`);assert.throws(()=>planStudy({...v,[key]:value}));
  }
  for(const change of [{difference:0},{sd:-1},{alpha:0},{ratio:0},{power:1},{dropout:.8}]){assert.ok(validateStudy({...v,...change}));assert.throws(()=>planStudy({...v,...change}));}
});
test('power rises with sample size and requested power',()=>{
  assert.ok(studyPower(100,100,.5,.05)>studyPower(64,64,.5,.05));
  const v={difference:5,sd:10,alpha:.05,power:.8,ratio:1,dropout:0};assert.ok(planStudy({...v,power:.9}).nA>planStudy(v).nA);
});
const source={id:'verified',title:'Research paper',authors:'Author',year:2020,url:'https://doi.org/10.test/source',category:'Aging clocks',studyType:'Observational',summary:'A source note.',limitation:'Observational only.',tags:[]};
const answer={title:'A qualified answer',paragraphs:[{heading:'Finding',body:'A research finding.',sourceIds:['verified']}],limitations:['Observational evidence cannot establish causality.']};
test('AI output rejects invented citations, uncited paragraphs and invalid structures',()=>{
  assert.deepEqual(parseCitedAnswer(answer,[source]),answer);
  assert.throws(()=>parseCitedAnswer({...answer,paragraphs:[{...answer.paragraphs[0],sourceIds:['invented']}]},[source]));
  assert.throws(()=>parseCitedAnswer({...answer,paragraphs:[{...answer.paragraphs[0],sourceIds:[]}]},[source]));
  assert.throws(()=>parseCitedAnswer({...answer,unexpected:true},[source]));
});
test('the model request includes only chosen public notes and a bounded citation schema',()=>{
  const request=buildCopilotRequest('Compare the model with chronological age.',[source],'gpt-4.1-mini');
  assert.equal(request.store,false);assert.equal(request.max_output_tokens,2000);assert.equal(request.text.format.strict,true);
  assert.deepEqual(request.text.format.schema.properties.paragraphs.items.properties.sourceIds.items.enum,['verified']);
  assert.equal(JSON.parse(request.input).sourceNotes.length,1);assert.ok(request.instructions.includes('not from memory'));
});
test('Azure uses the configured deployment and api-key header, rejects untrusted endpoints, and never falls back with an Azure secret',()=>{
  const config={AZURE_OPENAI_API_KEY:'test-secret',AZURE_OPENAI_RESPONSES_URL:'https://resource.services.ai.azure.com/openai/v1/responses',AZURE_OPENAI_DEPLOYMENT:'gpt-6-luna'};
  const provider=resolveAIProvider(config);assert.equal(provider.provider,'azure');assert.equal(provider.model,'gpt-6-luna');
  assert.equal(providerHeaders(provider)['api-key'],'test-secret');assert.equal(providerHeaders(provider).Authorization,undefined);
  for(const url of ['http://resource.services.ai.azure.com/openai/v1/responses','https://services.ai.azure.com.attacker.test/openai/v1/responses','https://resource.services.ai.azure.com/other','https://resource.services.ai.azure.com/openai/v1/responses?key=secret'])assert.equal(resolveAIProvider({...config,AZURE_OPENAI_RESPONSES_URL:url,OPENAI_API_KEY:'another-test-secret'}),null);
  assert.equal(resolveAIProvider({...config,AZURE_OPENAI_DEPLOYMENT:undefined}),null);
  assert.equal(resolveAIProvider({}),null);
  const luna=buildCopilotRequest('Compare these measurements.',[source],'gpt-6-luna');assert.equal(luna.max_output_tokens,5000);assert.equal(luna.reasoning.effort,'medium');assert.equal(luna.store,false);
});
