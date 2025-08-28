

import Link from "next/link"
import { supabase } from '@/lib/supabaseClient'
import { Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
<button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">
  RSVP Now
</button>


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
    .from('events')
    .select('id,title,description,date,city')
    .gte('date', today)
    .order('date', { ascending: true })

  if (error) {
    console.error("Supabase error:", JSON.stringify(error, null, 2))
    return []
  }
  return data || []
}

export default async function Page() {
  const events = await getUpcomingEvents()

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Upcoming Events</h1>
      <p className="text-muted-foreground mb-8">Discover and RSVP to upcoming events near you.</p>

      <div className="space-y-6">
        {events.map((e) => (
          <Card key={e.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <CardTitle>
                <Link href={`/events/${e.id}`} className="hover:underline">
                  {e.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-muted-foreground gap-4 mb-2">
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  {new Date(e.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  {e.city}
                </div>
              </div>
              <p className="text-sm mb-4">{e.description}</p>
              <button asChild>
                <Link href={`/events/${e.id}/rsvp`}>RSVP Now</Link>
              </button>
            </CardContent>
          </Card>
        ))}

        {events.length === 0 && (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-lg font-medium">No upcoming events 📭</p>
            <p className="text-sm text-muted-foreground mt-2">
              Check back later or explore past events.
            </p>
          </div>
        )}
      </div>
    </main>
  )
}