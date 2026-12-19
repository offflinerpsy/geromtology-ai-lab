"use client";

import { useId, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, FileText, Lock, Printer } from 'lucide-react';
import type { LeadSilo } from '@/lib/leads';

export interface EmailLeadMagnetProps {
  silo: LeadSilo;
  sourcePath: string;
  magnetId?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
}

const MAGNET_DEFAULTS: Record<
  LeadSilo,
  {
    magnetId: string;
    heading: string;
    description: string;
    buttonLabel: string;
    checklistTitle: string;
    checklistNote: string;
    items: readonly { label: string; detail: string }[];
  }
> = {
  longevity: {
    magnetId: 'phenoage-quest-labcorp-pdf',
    heading: 'Get the 9-marker Quest & Labcorp PhenoAge checklist',
    description:
      'Receive the US-unit bloodwork cheat sheet showing which routine CBC, CMP, and hs-CRP values to request before running the calculator.',
    buttonLabel: 'Send checklist',
    checklistTitle: '9-Marker Quest/Labcorp PhenoAge Checklist',
    checklistNote:
      'Bring these exact marker names and unit checks when requesting a CBC with differential, Comprehensive Metabolic Panel (CMP), and hs-CRP.',
    items: [
      { label: 'Albumin (CMP)', detail: 'Conventional unit: g/dL.' },
      { label: 'Creatinine (CMP)', detail: 'Conventional unit: mg/dL.' },
      { label: 'Glucose, fasting (CMP)', detail: 'Conventional unit: mg/dL.' },
      { label: 'C-reactive protein / hs-CRP', detail: 'Check units carefully: US labs often report mg/L, while the Levine formula expects mg/dL (divide mg/L by 10).' },
      { label: 'Lymphocytes % (CBC with differential)', detail: 'Use percentage (%), not absolute lymphocyte count.' },
      { label: 'Mean Cell Volume / MCV (CBC)', detail: 'Unit: fL.' },
      { label: 'Red Cell Distribution Width / RDW (CBC)', detail: 'Use RDW-CV (%), not RDW-SD.' },
      { label: 'Alkaline Phosphatase / ALP (CMP)', detail: 'Unit: U/L.' },
      { label: 'White Blood Cells / WBC (CBC)', detail: 'US unit: 10³/µL (same numeric value as 10⁹/L).' },
    ],
  },
  tests: {
    magnetId: 'lab-panel-comparison-pdf',
    heading: 'Get the US lab panel comparison & doctor discussion sheet',
    description:
      'Save a concise reference covering routine blood markers, epigenetic testing questions, and what to ask before ordering at Quest or Labcorp.',
    buttonLabel: 'Send comparison sheet',
    checklistTitle: '9-Marker Quest/Labcorp PhenoAge Checklist',
    checklistNote:
      'Before purchasing a multi-hundred-dollar longevity panel, verify whether your annual preventive draw already covers these 9 routine markers.',
    items: [
      { label: 'Albumin (CMP)', detail: 'Conventional unit: g/dL.' },
      { label: 'Creatinine (CMP)', detail: 'Conventional unit: mg/dL.' },
      { label: 'Glucose, fasting (CMP)', detail: 'Conventional unit: mg/dL.' },
      { label: 'C-reactive protein / hs-CRP', detail: 'Often billed separately from a standard CMP. Convert mg/L to mg/dL by dividing by 10 if needed.' },
      { label: 'Lymphocytes % (CBC with differential)', detail: 'Ensure the order includes a differential; percentage (%), not absolute count.' },
      { label: 'Mean Cell Volume / MCV (CBC)', detail: 'Unit: fL.' },
      { label: 'Red Cell Distribution Width / RDW (CBC)', detail: 'Use RDW-CV (%), not RDW-SD.' },
      { label: 'Alkaline Phosphatase / ALP (CMP)', detail: 'Unit: U/L.' },
      { label: 'White Blood Cells / WBC (CBC)', detail: 'US unit: 10³/µL.' },
    ],
  },
  'care-planning': {
    magnetId: 'aging-in-place-ccrc-guide-pdf',
    heading: 'Get the US Aging-in-Place & CCRC planning checklist',
    description:
      'A practical family guide comparing home safety modifications, part-time home care, and Life Plan Community (CCRC) contract questions.',
    buttonLabel: 'Send planning guide',
    checklistTitle: 'US Family Aging-in-Place & CCRC Cost Checklist',
    checklistNote:
      'Review these items together during a calm planning conversation before a fall or hospitalization forces an urgent move.',
    items: [
      { label: 'Single-level living & bathroom access', detail: 'Verify step-free entry, sturdy grab bars, non-slip shower flooring, and clear nighttime lighting.' },
      { label: 'Fall-response & medication routine', detail: 'Confirm reliable phone reach, wearable alert preference, and written medication list updated with the primary doctor.' },
      { label: 'Weekly transportation & groceries', detail: 'List realistic backup drivers, delivery options, and appointment support if driving slows down.' },
      { label: 'Home care budget comparison', detail: 'Ask local US agencies for hourly minimums, caregiver continuity, and whether tasks cover companionship vs. personal care.' },
      { label: 'CCRC contract type (Type A, B, or C)', detail: 'Confirm entrance fee refundability rules, monthly fee escalation history, and skilled nursing transfer terms.' },
      { label: 'Medicare & long-term care boundaries', detail: 'Remember that standard Medicare generally does not pay for ongoing custodial care; check long-term care policy triggers.' },
      { label: 'Legal & health decision documents', detail: 'Verify where Healthcare Proxy / Durable Power of Attorney and HIPAA release documents are stored.' },
    ],
  },
};

export default function EmailLeadMagnet({
  silo,
  sourcePath,
  magnetId,
  heading,
  description,
  buttonLabel,
}: EmailLeadMagnetProps) {
  const preset = MAGNET_DEFAULTS[silo];
  const inputId = useId();
  const honeypotId = useId();

  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const resolvedMagnetId = magnetId ?? preset.magnetId;
  const resolvedHeading = heading ?? preset.heading;
  const resolvedDescription = description ?? preset.description;
  const resolvedButton = buttonLabel ?? preset.buttonLabel;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          magnetId: resolvedMagnetId,
          silo,
          sourcePath,
          website,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as { message?: string; error?: string };

      if (response.status === 201 || response.ok) {
        setStatus('success');
        setFeedback(
          payload.message || 'Thanks — your request is saved. Use the printable checklist below right away.',
        );
        setEmail('');
        return;
      }

      setStatus('error');
      setFeedback(payload.error || 'Could not save your request. Please try again shortly.');
    } catch {
      setStatus('error');
      setFeedback('Network error while saving your request. Please check your connection and try again.');
    }
  }

  return (
    <section className="funnel-lead-card" aria-label={resolvedHeading}>
      <div className="funnel-lead-copy">
        <span className="funnel-lead-eyebrow">
          <FileText size={14} strokeWidth={1.9} aria-hidden="true" />
          Free printable guide
        </span>
        <h2>{resolvedHeading}</h2>
        <p>{resolvedDescription}</p>
      </div>

      {status === 'success' ? (
        <div className="funnel-lead-success" role="status">
          <p className="funnel-lead-confirmation">
            <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
            <span>{feedback}</span>
          </p>
          <details className="funnel-checklist" open>
            <summary>{preset.checklistTitle}</summary>
            <div className="funnel-checklist-body">
              <p className="funnel-checklist-note">{preset.checklistNote}</p>
              <ul className="funnel-checklist-list">
                {preset.items.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="funnel-btn funnel-btn-secondary funnel-print-btn"
                onClick={() => window.print()}
              >
                <Printer size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>Print checklist</span>
              </button>
            </div>
          </details>
        </div>
      ) : (
        <form className="funnel-lead-form" onSubmit={handleSubmit} noValidate>
          <div className="funnel-lead-row">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === 'submitting'}
              required
            />
            <div className="funnel-honeypot" aria-hidden="true">
              <label htmlFor={honeypotId}>Leave this field blank</label>
              <input
                id={honeypotId}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>
            <button
              type="submit"
              className="funnel-btn funnel-btn-primary funnel-btn-arrow"
              disabled={status === 'submitting'}
            >
              <span>{status === 'submitting' ? 'Saving...' : resolvedButton}</span>
              {status !== 'submitting' && (
                <ArrowRight size={16} strokeWidth={1.9} className="funnel-arrow-icon" aria-hidden="true" />
              )}
            </button>
          </div>
          {status === 'error' && (
            <p className="funnel-lead-error" role="alert">
              {feedback}
            </p>
          )}
          <p className="funnel-lead-privacy">
            <Lock size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>No spam. Unsubscribe anytime. We only record your email and requested guide.</span>
          </p>
        </form>
      )}
    </section>
  );
}
