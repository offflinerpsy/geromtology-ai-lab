"use client";

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Link from '@/components/site/research-link';
import {
  EASE_OUT,
  SPRING_LAYOUT,
  SPRING_PRESS,
  useHydratedReducedMotion,
} from '@/lib/ease';
import { BeButton } from '@/components/motion/BeButton';
import EmailLeadMagnet from './EmailLeadMagnet';
import PartnerSpotlight from './PartnerSpotlight';

type ReadinessTier = 'strong' | 'review' | 'priority';

interface CheckInOption {
  id: string;
  label: string;
  hint: string;
  tier: ReadinessTier;
}

interface CheckInQuestion {
  id: string;
  domain: string;
  prompt: string;
  helper: string;
  recommendation: string;
  options: readonly CheckInOption[];
}

const QUESTIONS: readonly CheckInQuestion[] = [
  {
    id: 'bathroom-fall-safety',
    domain: 'Bathroom & fall safety',
    prompt: 'How well set up is the main bathroom for slipping and balance support?',
    helper: 'Bathrooms account for a large share of preventable home falls during everyday routines.',
    recommendation: 'Inspect shower traction, securely mounted grab bars (not towel racks), and raised toilet seating if transfers feel stiff.',
    options: [
      { id: 'strong', label: 'Well prepared', hint: 'Walk-in or low-step shower, grab bars, and non-slip mats are already installed.', tier: 'strong' },
      { id: 'review', label: 'Partial setup', hint: 'Non-slip mat is in place, but sturdy wall-mounted grab bars or seating are missing.', tier: 'review' },
      { id: 'priority', label: 'Needs attention', hint: 'High tub step, slippery floor, or holding onto sinks/towel bars for balance.', tier: 'priority' },
    ],
  },
  {
    id: 'stairs-entryway',
    domain: 'Stairs & entryway',
    prompt: 'Can the person enter the home and reach essential rooms without navigating difficult stairs?',
    helper: 'Consider daily groceries, carrying laundry, and recovering smoothly from a sprain or minor procedure.',
    recommendation: 'Walk the main entrance path checking handrail firmness, loose rugs, threshold lips, and whether a bedroom/bath exists on the main floor.',
    options: [
      { id: 'strong', label: 'Step-free or single-level', hint: 'Essential rooms sit on one floor, or sturdy handrails cover every step comfortably.', tier: 'strong' },
      { id: 'review', label: 'Manageable with updates', hint: 'A few steps at the entry or bedroom stairs exist, with minor rail or clutter fixes needed.', tier: 'review' },
      { id: 'priority', label: 'Difficult or tiring', hint: 'Stairs feel unsteady, lack solid handrails on both sides, or block main living spaces.', tier: 'priority' },
    ],
  },
  {
    id: 'lighting-night-paths',
    domain: 'Lighting & nighttime paths',
    prompt: 'Are hallways, stair edges, and the bedroom-to-bathroom path well lit after dark?',
    helper: 'Clear contrast and automatic night lighting reduce disorientation during nighttime trips.',
    recommendation: 'Add plug-in dusk-to-dawn nightlights along the bed-to-bathroom path and tape down or remove throw rugs and loose cords.',
    options: [
      { id: 'strong', label: 'Bright and clear', hint: 'Motion or night lighting covers hallways, and walkways stay free of cords and rugs.', tier: 'strong' },
      { id: 'review', label: 'A few dark spots', hint: 'Main rooms are well lit, though switches are hard to reach or loose rugs remain.', tier: 'review' },
      { id: 'priority', label: 'Dim or cluttered paths', hint: 'Walking at night relies on darkness, small lamps, or stepping around rugs and cords.', tier: 'priority' },
    ],
  },
  {
    id: 'medication-organization',
    domain: 'Medication organization',
    prompt: 'How reliably are prescriptions, over-the-counter items, and refill schedules managed?',
    helper: 'Include both daily timing and keeping an updated written list for doctor or urgent-care visits.',
    recommendation: 'Keep a single printed medication list (including supplements) on the fridge and consider a weekly pill organizer or pharmacy blister packs.',
    options: [
      { id: 'strong', label: 'Clear system', hint: 'Pill organizer or routine works consistently, with an up-to-date list on hand.', tier: 'strong' },
      { id: 'review', label: 'Occasionally missed', hint: 'Multiple bottles cause occasional confusion around refills, changes, or timing.', tier: 'review' },
      { id: 'priority', label: 'Hard to track', hint: 'Doses are skipped or doubled, or no single list matches what is currently taken.', tier: 'priority' },
    ],
  },
  {
    id: 'daily-mobility-chair-rise',
    domain: 'Daily mobility & chair rise',
    prompt: 'How comfortably can the person stand up from a firm chair without pushing heavily with their arms?',
    helper: 'Rising from a chair reflects leg strength and balance used for toileting, cooking, and getting into a car.',
    recommendation: 'Consider mentioning stiffness, balance shifts, or leg weakness at the next primary-care visit and ask about physical therapy or progressive strength work.',
    options: [
      { id: 'strong', label: 'Steady and independent', hint: 'Standing up, walking across rooms, and turning feel stable without support.', tier: 'strong' },
      { id: 'review', label: 'Uses armrests sometimes', hint: 'Slightly slower to rise after sitting, or occasionally steadies on furniture.', tier: 'review' },
      { id: 'priority', label: 'Noticeably unsteady', hint: 'Needs effort from arms, help from another person, or feels dizzy/off-balance when standing.', tier: 'priority' },
    ],
  },
  {
    id: 'emergency-response',
    domain: 'Emergency response',
    prompt: 'If a fall or sudden symptom happens while alone, how quickly could help be reached?',
    helper: 'A phone left charging in another room often is not reachable from the floor after a slip.',
    recommendation: 'Discuss keeping a charged phone within reach, listing emergency contacts prominently, or comparing no-lock-in medical alert options.',
    options: [
      { id: 'strong', label: 'Reliable backup', hint: 'Phone or wearable alert is kept on hand, and neighbors or family check in regularly.', tier: 'strong' },
      { id: 'review', label: 'Inconsistent reach', hint: 'Phone is carried most of the day, though left behind during showers or nighttime.', tier: 'review' },
      { id: 'priority', label: 'No dependable plan', hint: 'Lives alone without a wearable alert or regular check-in routine if unable to stand.', tier: 'priority' },
    ],
  },
  {
    id: 'social-transportation',
    domain: 'Social & transportation access',
    prompt: 'How realistic is getting to groceries, appointments, and social visits without relying on one driver?',
    helper: 'Driving changes can happen suddenly after eye, joint, or medication adjustments.',
    recommendation: 'Map out backup rides (family rotation, rideshare, local senior transit), grocery delivery, and weekly social routines before driving slows down.',
    options: [
      { id: 'strong', label: 'Multiple reliable options', hint: 'Easy access to errands, friends, and medical visits even if personal driving pauses.', tier: 'strong' },
      { id: 'review', label: 'Mostly self-driven', hint: 'Works well today, but there is no tested backup for appointments or bad weather.', tier: 'review' },
      { id: 'priority', label: 'Isolated or strained', hint: 'Missing appointments, groceries, or social contact because transport feels hard.', tier: 'priority' },
    ],
  },
  {
    id: 'care-backup-plan',
    domain: 'Care backup plan',
    prompt: 'Has your family talked through a calm backup plan—including costs and legal documents—before a rush?',
    helper: 'Standard Medicare generally does not pay for ongoing custodial home care or independent living rent.',
    recommendation: 'Gather Healthcare Proxy / Durable Power of Attorney locations, check any long-term care policy triggers, and review Aging in Place vs. CCRC options calmly.',
    options: [
      { id: 'strong', label: 'Documented and shared', hint: 'Key contacts, healthcare proxy, and realistic home-care vs. community preferences are known.', tier: 'strong' },
      { id: 'review', label: 'Partially discussed', hint: 'Some paperwork exists, but finances, part-time help, or community preferences remain unclear.', tier: 'review' },
      { id: 'priority', label: 'Not started yet', hint: 'No shared documents, budget notes, or backup caregiver conversation has taken place.', tier: 'priority' },
    ],
  },
];

const TIER_META: Record<ReadinessTier, { title: string; summary: string; className: string }> = {
  strong: {
    title: 'Strong Foundation',
    summary: 'Areas that already support safer, calmer independent living.',
    className: 'aip-tier-strong',
  },
  review: {
    title: 'Practical Updates to Review',
    summary: 'Low-friction adjustments worth checking over the next few weeks.',
    className: 'aip-tier-review',
  },
  priority: {
    title: 'Priority Conversation Topics',
    summary: 'Higher-impact items to walk through with family or a clinician soon.',
    className: 'aip-tier-priority',
  },
};

export default function AgingInPlaceCheckIn() {
  const prefersReducedMotion = useHydratedReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasInteractedRef = useRef(false);

  const currentQuestion = QUESTIONS[step];
  const selectedId = answers[currentQuestion.id];
  const isLastStep = step === QUESTIONS.length - 1;
  const completedCount = Object.keys(answers).length;
  const progressValue = step + (selectedId ? 1 : 0);
  const progressPct = (progressValue / QUESTIONS.length) * 100;

  const focusActiveHeading = () => {
    if (!hasInteractedRef.current) return;
    if (showSummary) resultHeadingRef.current?.focus();
    else questionHeadingRef.current?.focus();
  };

  useEffect(() => {
    if (prefersReducedMotion && hasInteractedRef.current) {
      if (showSummary) resultHeadingRef.current?.focus();
      else questionHeadingRef.current?.focus();
    }
  }, [prefersReducedMotion, step, showSummary]);

  function handleSelect(optionId: string) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  }

  function handleNext() {
    if (!selectedId) return;
    hasInteractedRef.current = true;
    setDirection(1);
    if (isLastStep) {
      setShowSummary(true);
    } else {
      setStep((prev) => prev + 1);
    }
  }

  function handleBack() {
    hasInteractedRef.current = true;
    setDirection(-1);
    if (showSummary) {
      setShowSummary(false);
    } else if (step > 0) {
      setStep((prev) => prev - 1);
    }
  }

  function handleReset() {
    hasInteractedRef.current = true;
    setDirection(-1);
    setAnswers({});
    setStep(0);
    setShowSummary(false);
  }

  const grouped: Record<ReadinessTier, { question: CheckInQuestion; option: CheckInOption }[]> = {
    priority: [],
    review: [],
    strong: [],
  };

  for (const question of QUESTIONS) {
    const answerId = answers[question.id];
    const option = question.options.find((item) => item.id === answerId);
    if (option) {
      grouped[option.tier].push({ question, option });
    }
  }

  const enterOffset = prefersReducedMotion ? 0 : direction * 14;
  const exitOffset = prefersReducedMotion ? 0 : direction * -14;

  return (
    <div className="checkin-workspace aip-workspace">
      <div className="checkin-context">
        <span>8 questions · ~2 minutes · Private reflection (unscored)</span>
        <span>Stays in browser memory only</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!showSummary ? (
          <motion.section
            key={`aip-step-${step}`}
            className="checkin-question-card"
            aria-label="Aging in Place Readiness Check-In"
            initial={{ opacity: 0, x: enterOffset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: exitOffset }}
            transition={{
              duration: prefersReducedMotion ? 0.08 : 0.18,
              ease: EASE_OUT,
            }}
            onAnimationComplete={focusActiveHeading}
          >
            <div className="checkin-progress-heading">
              <span>
                Question {step + 1} of {QUESTIONS.length} · {currentQuestion.domain}
              </span>
              <span>{completedCount} of {QUESTIONS.length} answered</span>
            </div>
            <div
              className="checkin-progress be-progress-track"
              role="progressbar"
              aria-label="Check-in progress"
              aria-valuemin={0}
              aria-valuemax={QUESTIONS.length}
              aria-valuenow={progressValue}
            >
              <motion.span
                className="be-progress-fill"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={prefersReducedMotion ? { duration: 0 } : SPRING_LAYOUT}
              />
            </div>
            <fieldset className="checkin-fieldset">
              <legend>
                <h2 ref={questionHeadingRef} tabIndex={-1} data-long="true">
                  {currentQuestion.prompt}
                </h2>
              </legend>
              <p className="checkin-question-help">{currentQuestion.helper}</p>
              <div className="checkin-options aip-options">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedId === option.id;
                  return (
                    <motion.label
                      key={option.id}
                      className="checkin-option"
                      data-selected={isSelected}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                      transition={prefersReducedMotion ? { duration: 0 } : SPRING_PRESS}
                    >
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={option.id}
                        checked={isSelected}
                        onChange={() => handleSelect(option.id)}
                      />
                      <span>
                        <strong>{option.label}</strong>
                        <small>{option.hint}</small>
                      </span>
                    </motion.label>
                  );
                })}
              </div>
            </fieldset>

            <div className="checkin-step-actions">
              <BeButton
                variant="ghost"
                size="md"
                onClick={handleBack}
                disabled={step === 0}
              >
                Previous
              </BeButton>
              <BeButton
                variant="primary"
                size="md"
                onClick={handleNext}
                disabled={!selectedId}
                arrow={!isLastStep}
              >
                {isLastStep ? 'View Readiness Summary' : 'Next Question'}
              </BeButton>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="aip-summary"
            className="checkin-result aip-result"
            aria-live="polite"
            initial={{ opacity: 0, x: enterOffset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: exitOffset }}
            transition={{
              duration: prefersReducedMotion ? 0.08 : 0.2,
              ease: EASE_OUT,
            }}
            onAnimationComplete={focusActiveHeading}
          >
            <div className="checkin-result-heading">
              <div>
                <p>Private in-browser reflection · Not a medical diagnosis</p>
                <h2 ref={resultHeadingRef} tabIndex={-1}>
                  Your Aging in Place readiness summary
                </h2>
              </div>
            </div>
            <p className="checkin-interpretation">
              This unscored reflection organizes your 8 responses into calm next steps for a family conversation or home walkthrough. Nothing was transmitted to a server or saved outside this browser tab.
            </p>

            <div className="aip-summary-grid">
              {(['priority', 'review', 'strong'] as const).map((tier) => {
                const items = grouped[tier];
                if (items.length === 0) return null;
                const meta = TIER_META[tier];
                return (
                  <div key={tier} className={`aip-tier-group ${meta.className}`}>
                    <div className="aip-tier-header">
                      <h3>{meta.title}</h3>
                      <span>{items.length} of {QUESTIONS.length}</span>
                    </div>
                    <p className="aip-tier-desc">{meta.summary}</p>
                    <ul className="aip-tier-list">
                      {items.map(({ question, option }) => (
                        <li key={question.id}>
                          <div className="aip-item-top">
                            <strong>{question.domain}</strong>
                            <span className="aip-item-choice">{option.label}</span>
                          </div>
                          <p>{tier === 'strong' ? option.hint : question.recommendation}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="checkin-result-actions">
              <BeButton variant="secondary" size="md" onClick={handleBack}>
                Review answers
              </BeButton>
              <BeButton variant="ghost" size="md" onClick={handleReset}>
                Start over
              </BeButton>
              <BeButton variant="secondary" size="md" onClick={() => window.print()}>
                Print summary
              </BeButton>
            </div>

            <div className="aip-funnel-section">
              <EmailLeadMagnet
                silo="care-planning"
                sourcePath="/check-ins/aging-in-place"
              />
              <PartnerSpotlight
                slot="home_safety"
                silo="care-planning"
                sourcePath="/check-ins/aging-in-place"
                fallbackToLeadMagnet={false}
              />
            </div>

            <p className="checkin-next">
              Explore more US guides in <Link href="/care-planning">Care Planning</Link>, or check muscle strength with the validated{' '}
              <Link href="/tools/check-ins/muscle-function">SARC-F Muscle Function Check-In</Link>.
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      <p className="checkin-privacy">
        <strong>Privacy notice:</strong> Your check-in answers stay strictly in local browser memory and disappear when you close or reload this tab. They are never sent to our servers, analytics, or any AI tool.
      </p>
    </div>
  );
}
