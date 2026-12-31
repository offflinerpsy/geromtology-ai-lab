"use client";

import { useState } from "react";

const rooms = [
  ["Front door", [
    "Clear the path from the driveway or sidewalk to the door.",
    "Check that the porch light shows the edge of each step.",
    "Arrange a repair for loose steps or a wobbly handrail.",
  ]],
  ["Living room & halls", [
    "Move cords out of the walking path.",
    "Remove loose rugs or secure them with nonslip backing.",
    "Make space around furniture for the walker or cane you use.",
  ]],
  ["Stairs", [
    "Move shoes, bags and laundry off the steps.",
    "Check for working light switches at both ends of the stairs.",
    "Ask about secure handrails on both sides and loose carpet repairs.",
  ]],
  ["Bedroom", [
    "Put a lamp within reach of the bed.",
    "Clear a path from the bed to the bathroom.",
    "Add a night-light where the hallway gets dark.",
  ]],
  ["Bathroom", [
    "Check the tub or shower floor for a nonslip surface.",
    "Ask a qualified installer about grab bars by the toilet and in the shower.",
    "Move towels and soap within easy reach.",
  ]],
  ["Kitchen", [
    "Move everyday dishes to a shelf near waist height.",
    "Keep the route from the sink to the table clear.",
    "Check the light over the counter where you chop food.",
  ]],
] as const;

// Scope print styles to these two buttons. The cost guide has its own print action.
export function printHomeChecklist() {
  const root = document.documentElement;
  const clear = () => root.removeAttribute("data-print-home");
  root.setAttribute("data-print-home", "");
  window.addEventListener("afterprint", clear, { once: true });
  window.print();
}

export default function HomeWalk() {
  const [jobs, setJobs] = useState<string[]>([]);
  const [first, setFirst] = useState("");
  const [who, setWho] = useState("");
  const [when, setWhen] = useState("");
  const priority = jobs.includes(first) ? first : jobs[0] || "";
  function toggle(job: string) {
    const next = jobs.includes(job) ? jobs.filter(item => item !== job) : [...jobs, job];
    if (priority === job) {
      setFirst("");
      setWho("");
      setWhen("");
    }
    setJobs(next);
  }

  return (
    <section id="home-walk" aria-labelledby="walk-title" className="walk">
      <div className="hub-shell cp-shell">
        <div className="walk-intro">
          <div>
            <h2 id="walk-title">Which jobs need doing at home?</h2>
            <p>Check the jobs you want to do. Leave the rest blank. Ask before moving anything, and leave repairs to someone qualified.</p>
          </div>
          <a className="walk-jump" href="#first-job" aria-live="polite">
            {jobs.length ? `Review my list (${jobs.length})` : "See the plan"}
          </a>
        </div>
        <p className="walk-paper"><strong>Gerontology.app</strong> &nbsp; / &nbsp; Family care planning</p>
        <h2 className="walk-paper">Aging in place checklist</h2>
        <p className="walk-paper">Mark the jobs you want to do. Ask before moving anything. Leave repairs to a qualified professional.</p>
        <div className="walk-rooms">
          {rooms.map(([room, tasks]) => (
            <fieldset key={room}>
              <legend>{room}</legend>
              {tasks.map(task => (
                <label key={task}>
                  <input type="checkbox" autoComplete="off" checked={jobs.includes(task)} onChange={() => toggle(task)} />
                  <span>{task}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <div className="walk-plan" id="first-job">
          <h3>What will you do first?</h3>
          {jobs.length > 0 ? (
            <div className="walk-choices">
              <p aria-live="polite">{jobs.length === 1 ? "One job on your list." : `${jobs.length} jobs on your list. Choose one to start with.`}</p>
              {jobs.map(job => (
                <label key={job}>
                  <input type="radio" name="first-job" autoComplete="off" checked={priority === job}
                    onChange={() => { setFirst(job); setWho(""); setWhen(""); }} />
                  <span>{job}</span>
                </label>
              ))}
              <div className="walk-write">
                <label>Who can help?<input maxLength={26} autoComplete="off" placeholder="First name or initials" value={who} onChange={event => setWho(event.target.value)} /></label>
                <label>By when?<input maxLength={22} autoComplete="off" placeholder="For example, Friday" value={when} onChange={event => setWhen(event.target.value)} /></label>
              </div>
            </div>
          ) : (
            <p className="walk-choices">Choose a job above or print a blank copy. For example, if the lamp is across the room, ask Sam to move it beside the bed before tonight.</p>
          )}
          <div className="walk-paper">
            <p><strong>First job</strong> &nbsp; {priority || "______________________________________________________________________"}</p>
            <p><strong>Who</strong> &nbsp; {who || "___________________________"} &nbsp;&nbsp; <strong>By when</strong> &nbsp; {when || "___________________________"}</p>
          </div>
          <div className="walk-actions">
            <button type="button" onClick={printHomeChecklist}>{jobs.length ? "Print my checklist" : "Print a blank checklist"}</button>
            {jobs.length > 0 && <button type="button" onClick={() => {setJobs([]); setFirst(""); setWho(""); setWhen("");}}>Clear my list</button>}
            <a href="#home-walk">Back to the rooms</a>
          </div>
          <p className="walk-private">Print or save as PDF before leaving. Your choices stay in this page and clear on reload. Changing the first job clears its name and date.</p>
        </div>
        <p className="walk-notes">For more home safety ideas, see the <a href="https://www.cdc.gov/steadi/pdf/steadi-brochure-checkforsafety-508.pdf">CDC fall prevention checklist</a> and <a href="https://www.aarp.org/home-living/aging-in-place-checklist/">AARP’s home guide</a>. This planning sheet cannot determine whether someone can live alone.</p>
        <p className="walk-paper">Further reading &nbsp; CDC, Check for Safety &nbsp; · &nbsp; AARP, Your Home Checklist for Aging in Place</p>
        <a className="walk-more" href="#readiness-checklist">Next, talk through five family questions</a>
      </div>
    </section>
  );
}
