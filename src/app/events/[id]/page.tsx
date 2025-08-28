import { supabase } from "@/lib/supabaseClient"

type Event = {
  id: string
  title: string
  description: string | null
  date: string
  city: string
}

type RSVP = {
  id: string
  user_id: string
  status: string | null
}

async function getEventWithRSVPs(id: string): Promise<{ event: Event | null, rsvps: RSVP[] }> {
  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("id,title,description,date,city")
    .eq("id", id)
    .single()

  if (eventError) {
    console.error("Error fetching event:", eventError)
    return { event: null, rsvps: [] }
  }

  const { data: rsvps, error: rsvpError } = await supabase
    .from("rsvps")
    .select("id,user_id,status")
    .eq("event_id", id)

  if (rsvpError) {
    console.error("Error fetching RSVPs:", rsvpError)
    return { event, rsvps: [] }
  }

  return { event, rsvps: rsvps || [] }
}

export default async function EventPage({ params }: { params: { id: string } }) {
  const { event, rsvps } = await getEventWithRSVPs(params.id)

  if (!event) {
    return <p>Event not found</p>
  }

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1>{event.title}</h1>
      <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 6 }}>
        {new Date(event.date).toDateString()} • {event.city}
      </div>
      <p>{event.description}</p>

      <h2 style={{ marginTop: 24 }}>RSVPs</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {rsvps.map((rsvp) => (
          <li key={rsvp.id} style={{ borderBottom: "1px solid #73dd75ff", padding: "8px 0" }}>
            User: {rsvp.user_id} — Status: {rsvp.status || "No response"}
          </li>
        ))}
      </ul>

      {rsvps.length === 0 && <p>No RSVPs yet.</p>}
    </main>
  )
}
