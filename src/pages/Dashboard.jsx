import { useState } from 'react';
import {
  CalendarDays, TrendingUp, Users, Activity,
  Plus, X, LayoutDashboard, CheckCircle, Clock
} from 'lucide-react';
import { useEvents, useAuth, useToast } from '../context/AppContext';
import EventCard from '../components/EventCard';
import styles from './Dashboard.module.css';

const CATEGORIES = ['Workshop', 'Seminar', 'Social', 'Sports', 'Academic', 'Cultural', 'Tech'];

export default function Dashboard() {
  const { events, dispatch, lastUpdated } = useEvents();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', body: '', category: 'Workshop' });
  const [activeTab, setActiveTab] = useState('all');

  const active = events.filter(e => e.status === 'active');
  const inactive = events.filter(e => e.status === 'inactive');
  const totalAttendees = events.reduce((s, e) => s + (e.attendees || 0), 0);

  const stats = [
    { label: 'Total Events', value: events.length, icon: <CalendarDays size={20} />, color: 'blue', change: '+3 this week' },
    { label: 'Active Events', value: active.length, icon: <Activity size={20} />, color: 'green', change: `${Math.round(active.length / Math.max(events.length, 1) * 100)}% active rate` },
    { label: 'Total Attendees', value: totalAttendees.toLocaleString(), icon: <Users size={20} />, color: 'accent', change: 'Across all events' },
    { label: 'Completion Rate', value: `${inactive.length}`, icon: <TrendingUp size={20} />, color: 'amber', change: 'Ended/inactive events' },
  ];

  const handleAdd = () => {
    if (!form.title.trim() || !form.body.trim()) {
      addToast('Please fill in all fields', 'error');
      return;
    }
    dispatch({
      type: 'ADD_EVENT',
      payload: {
        ...form,
        attendees: Math.floor(Math.random() * 50) + 5,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      },
    });
    addToast(`"${form.title}" event added!`, 'success');
    setForm({ title: '', body: '', category: 'Workshop' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    const event = events.find(e => e.id === id);
    dispatch({ type: 'DELETE_EVENT', payload: id });
    addToast(`Event deleted`, 'info');
  };

  const handleToggle = (id) => {
    const event = events.find(e => e.id === id);
    dispatch({ type: 'TOGGLE_STATUS', payload: id });
    const newStatus = event.status === 'active' ? 'inactive' : 'active';
    addToast(`Event set to ${newStatus}`, 'success');
  };

  const displayEvents = activeTab === 'all' ? events : activeTab === 'active' ? active : inactive;

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.icon}><LayoutDashboard size={22} /></div>
            <div>
              <h1 className={styles.title}>Dashboard</h1>
              <p className={styles.subtitle}>Welcome back, <strong>{user?.username}</strong></p>
            </div>
          </div>
          <div className={styles.headerRight}>
            {lastUpdated && (
              <div className={styles.lastUpdated}>
                <Clock size={13} />
                Last updated: {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            )}
            <button className={styles.addBtn} onClick={() => setShowForm(v => !v)}>
              {showForm ? <X size={16} /> : <Plus size={16} />}
              {showForm ? 'Cancel' : 'Add Event'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.label} className={`${styles.statCard} ${styles[`stat_${s.color}`]}`}>
              <div className={styles.statIcon}>{s.icon}</div>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
              <div className={styles.statChange}>{s.change}</div>
            </div>
          ))}
        </div>

        {/* Add Event Form */}
        {showForm && (
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>
              <Plus size={18} />
              New Event
            </h3>
            <div className={styles.formFields}>
              <div className={styles.field}>
                <label className={styles.label}>Event Title *</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="e.g., Spring Tech Workshop 2025"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Description *</label>
                <textarea
                  className={styles.textarea}
                  placeholder="Describe the event, what attendees can expect…"
                  value={form.body}
                  onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
                  rows={3}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Category</label>
                <select
                  className={styles.select}
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                >
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className={styles.formActions}>
              <button className={styles.submitBtn} onClick={handleAdd}>
                <CheckCircle size={16} />
                Create Event
              </button>
              <button className={styles.cancelFormBtn} onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Events Table */}
        <div className={styles.eventsSection}>
          <div className={styles.eventsSectionHead}>
            <h2 className={styles.eventsTitle}>Manage Events</h2>
            <div className={styles.tabs}>
              {[
                { key: 'all', label: `All (${events.length})` },
                { key: 'active', label: `Active (${active.length})` },
                { key: 'inactive', label: `Inactive (${inactive.length})` },
              ].map(t => (
                <button
                  key={t.key}
                  className={`${styles.tab} ${activeTab === t.key ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {displayEvents.length === 0 ? (
            <div className={styles.empty}>
              <p>No events in this category.</p>
            </div>
          ) : (
            <div className={styles.eventsGrid}>
              {displayEvents.slice(0, 12).map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  showActions
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
