import { supabase } from '@/lib/supabaseClient'

type Event = {
  id: string
  title: string
  description: string | null
  date: string
  city: string
}

async function getUpcomingEvents(): Promise<Event[]> {
  const today = new Date().toISOString().slice(0, 10) // YYYY-MM-DD
  const { data, error } = await supabase
    .from('Events')
    .select('id,title,description,date,city')
    .gte('date', today)
    .order('date', { ascending: true })

  if (error) {
    console.error(error)
    return []
  }
  return data || []
}

export default async function Page() {
  const events = await getUpcomingEvents()

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: 16 }}>
      <h1>Upcoming Events</h1>
      <p>Click an event to RSVP.</p>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {events.map((e) => (
          <li key={e.id} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, marginBottom: 12 }}>
            <h3 style={{ margin: '0 0 6px' }}>
              <a href={`/events/${e.id}`}>{e.title}</a>
            </h3>
            <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 6 }}>
              {new Date(e.date).toDateString()} • {e.city}
            </div>
            <p style={{ margin: 0 }}>{e.description}</p>
          </li>
        ))}
      </ul>

      {events.length === 0 && <p>No upcoming events.</p>}
    </main>
  )
}
