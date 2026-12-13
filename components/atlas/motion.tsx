"use client";
import { useEffect, useRef, useState } from 'react';
import { bindMotionPreference, revealOnScroll, staggeredIntro } from '@/lib/motion/reveal';
import { createNumericTween, power2Out } from '@/lib/motion/tween';
import { createPathMorph } from '@/lib/motion/path-morph';

export function AtlasMotion(){
  const marker=useRef<HTMLSpanElement>(null);
  useEffect(()=>{const root=marker.current?.closest('main');if(!root)return;
    return bindMotionPreference(()=>{
      const stopReveal=revealOnScroll(root.querySelectorAll('.atlas-section-heading,.atlas-perspective-grid article,.atlas-reading-row,.atlas-method-grid article,.atlas-ai-principle'));
      const stopIntro=staggeredIntro(root.querySelectorAll('.atlas-heading h1,.atlas-heading .atlas-lead,.lab-hero-actions'));
      return()=>{stopReveal();stopIntro();};
    });
  },[]);return <span ref={marker} hidden/>;
}
export function AnimatedNumber({value,decimals=0,grouped=false}:{value:number;decimals?:number;grouped?:boolean}){
  const formatted=value.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals,useGrouping:grouped});
  return <b className="atlas-animated-number">{formatted}</b>;
}

export function MorphPath({d,...props}:{d:string;fill?:string;stroke?:string;strokeWidth?:string;opacity?:string;className?:string}){
  const node=useRef<SVGPathElement>(null);const [first]=useState(d);
  useEffect(()=>{if(!node.current)return;const element=node.current;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){element.setAttribute('d',d);return;}
    const morph=createPathMorph(element.getAttribute('d') ?? d,d);
    const tween=createNumericTween({from:0,to:1,duration:.75,ease:power2Out,onUpdate:progress=>element.setAttribute('d',morph(progress))});
    return()=>{tween.kill();};
  },[d]);return <path ref={node} d={first} {...props}/>;
}
