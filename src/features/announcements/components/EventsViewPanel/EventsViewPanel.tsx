import { useState, useEffect } from 'react';
import { Calendar, Bell } from 'lucide-react';
import { getEventMessagesApi } from '@/features/announcements/eventMessageApi';

const EventsViewPanel = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getEventMessagesApi();
      setEvents(res.data.events || []);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div>
          <h2 className="page-title">Events & Announcements</h2>
          <p className="page-subtitle">Latest updates and news from your gym.</p>
        </div>
      </header>

      <div className="gym-card">
        {loading ? (
          <p>Loading...</p>
        ) : events.length === 0 ? (
          <div className="text-center p-10 text-[color:var(--text-muted)]">
            <Bell size={32} style={{ opacity: 0.5, marginBottom: 16, margin: '0 auto' }} />
            <p>No recent announcements.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {events.map((ev: any) => (
              <div className="p-5 rounded-xl [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] [box-shadow:0_4px_6px_rgba(0,0,0,0.02)]" key={ev._id}>
                <h4 className="font-bold text-[1.2rem] mb-2 text-[color:var(--primary)]">
                  {ev.title}
                </h4>
                <p className="text-[color:var(--text-primary)] mb-4 whitespace-pre-wrap leading-[1.6]">
                  {ev.message}
                </p>
                <div className="flex gap-4 text-[0.85rem] text-[color:var(--text-muted)]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar size={16} style={{ color: 'var(--primary)' }} /> 
                    {new Date(ev.scheduledDate).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsViewPanel;
