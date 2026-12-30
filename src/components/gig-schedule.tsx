import { artistUrl, displayDate, displayTime, getGigSchedule } from "@/lib/gig-events";

export async function GigSchedule() {
  const { status, events } = await getGigSchedule();
  return (
    <section className="gig-schedule gig-list-section" id="shows" aria-labelledby="gig-schedule-title">
      <div className="gig-schedule-copy">
        <p className="section-label">Upcoming shows</p>
        <h2 id="gig-schedule-title">Find Reid on stage.</h2>
        <p>Public dates, updated directly from Alpine Groove Guide.</p>
        <a className="text-link dark-link" href={artistUrl}>See the full AGG schedule ↗</a>
      </div>
      <div className="gig-list">
        {events.length ? <ul>{events.map(event => <li key={event.id}>
          <div className="gig-date"><time dateTime={event.date}>{displayDate(event.date)}</time><small>{displayTime(event.time)}</small></div>
          <div><h3>{event.title}</h3><p>{event.venue}</p></div>
          <a href={event.url} aria-label={`Event details: ${event.title}`}>Details ↗</a>
        </li>)}</ul> : <div className="gig-empty"><h3>{status === "unavailable" ? "The schedule is temporarily unavailable." : "New dates coming soon."}</h3><p>{status === "unavailable" ? "Check the public AGG profile for current details." : "Looking to bring live music to your venue or event? Let’s talk."}</p><a href="/book?service=performance">Ask about availability ↗</a></div>}
      </div>
    </section>
  );
}
