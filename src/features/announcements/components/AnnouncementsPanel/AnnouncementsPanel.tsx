import React, { useState, useEffect } from 'react';
import { Calendar, Send, Clock, Plus, Bell } from 'lucide-react';
import { createEventMessageApi, getEventMessagesApi } from '@/features/announcements/eventMessageApi';
import { useAppDispatch } from '@/app/hooks';
import { showSnackbar } from '@/components/GlobalSnackbar/snackbarSlice';

const AnnouncementsPanel = () => {
  const dispatch = useAppDispatch();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().split('T')[0]);
  const [sendNow, setSendNow] = useState(true);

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
      dispatch(showSnackbar({ message: 'Failed to fetch announcements', type: 'error' }));
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      dispatch(showSnackbar({ message: 'Title and Message are required', type: 'error' }));
      return;
    }

    if (message.length > 2000) {
      dispatch(showSnackbar({ message: 'Message cannot exceed 2000 characters', type: 'error' }));
      return;
    }

    try {
      await createEventMessageApi({
        title,
        message,
        scheduledDate,
        sendNow
      });
      dispatch(showSnackbar({ message: 'Announcement created successfully', type: 'success' }));
      setShowForm(false);
      setTitle('');
      setMessage('');
      fetchEvents();
    } catch (error) {
      console.error('Create event error:', error);
      dispatch(showSnackbar({ message: 'Failed to create announcement', type: 'error' }));
    }
  };

  return (
    <div className="page-container">
      <header className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title">Events & Announcements</h2>
          <p className="page-subtitle">Send push notifications to all gym members, trainers, and managers who have the app installed.</p>
        </div>
        <button className="btn-blue" onClick={() => setShowForm(!showForm)}>
          <Plus size={18} style={{ marginRight: 8 }} /> Create Announcement
        </button>
      </header>
 
      {showForm && (
        <div className="gym-card mb-6 [border:1px_solid_var(--primary)]">
          <h3 className="text-[1.2rem] font-semibold mb-4">New Announcement</h3>
          <form onSubmit={handleCreate}>
            <div className="form-group mb-4">
              <label className="form-label">Title (Event Name or Subject)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Gym Maintenance" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
              />
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Message Details</label>
              <textarea 
                className="form-input" 
                rows={4} 
                placeholder="Type the announcement message to send as push notification..." 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                maxLength={2000}
                required 
              />
              <div className="flex justify-between mt-1 text-[0.85rem]">
                <span style={{ color: message.length >= 2000 ? '#ef4444' : 'var(--text-muted)' }}>
                  {message.length} / 2000 characters
                </span>
                {message.length >= 2000 && (
                  <span className="text-[#ef4444]">Maximum length reached</span>
                )}
              </div>
            </div>

            <div className="flex gap-6 mb-6 flex-wrap">
              <div className="form-group flex-1 min-w-[200px]">
                <label className="form-label">Send Timing</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={sendNow} onChange={() => setSendNow(true)} />
                    <span>Send Now</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={!sendNow} onChange={() => setSendNow(false)} />
                    <span>Schedule for Date</span>
                  </label>
                </div>
              </div>

              {!sendNow && (
                <div className="form-group flex-1 min-w-[200px]">
                  <label className="form-label">Scheduled Date</label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={scheduledDate} 
                    onChange={(e) => setScheduledDate(e.target.value)} 
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn-blue">
                <Send size={18} style={{ marginRight: 8 }} /> 
                {sendNow ? 'Send Push Notification' : 'Schedule Announcement'}
              </button>
              <button type="button" className="btn-blue-outline" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="gym-card">
        <h3 className="text-[1.2rem] font-semibold mb-4">Announcement History</h3>
        
        {loading ? (
          <p>Loading...</p>
        ) : events.length === 0 ? (
          <div className="text-center p-10 text-[color:var(--text-muted)]">
            <Bell size={32} style={{ opacity: 0.5, marginBottom: 16 }} />
            <p>No announcements found.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {events.map((ev: any) => (
              <div className="p-4 rounded-lg [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)]" key={ev._id} style={{ borderLeft: `4px solid ${ev.status === 'Sent' ? '#10b981' : '#f59e0b'}` }}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-[1.1rem]">{ev.title}</h4>
                  <span className="py-1 px-2 rounded-xl text-[0.8rem] font-semibold" style={{ background: ev.status === 'Sent' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: ev.status === 'Sent' ? '#10b981' : '#f59e0b' }}>
                    {ev.status === 'Sent' ? 'Sent' : 'Pending'}
                  </span>
                </div>
                <p className="text-[color:var(--text-secondary)] mb-3 whitespace-pre-wrap">
                  {ev.message}
                </p>
                <div className="flex gap-4 text-[0.85rem] text-[color:var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> 
                    {new Date(ev.scheduledDate).toLocaleDateString('en-GB')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> 
                    Created {new Date(ev.createdAt).toLocaleDateString('en-GB')}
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

export default AnnouncementsPanel;

