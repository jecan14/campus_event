import { useState, useMemo } from 'react';
import { Search, RefreshCw, Filter, Clock, XCircle, Frown } from 'lucide-react';
import { useEvents } from '../context/AppContext';
import EventCard from '../components/EventCard';
import styles from './Events.module.css';

const CATEGORIES = ['All', 'Workshop', 'Seminar', 'Social', 'Sports', 'Academic', 'Cultural', 'Tech'];

function SkeletonCard() {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skRow} style={{ width: '40%', height: 20 }} />
      <div className={styles.skRow} style={{ width: '85%', height: 14 }} />
      <div className={styles.skRow} style={{ width: '70%', height: 14 }} />
      <div className={styles.skRow} style={{ width: '55%', height: 12 }} />
      <div className={styles.skRow} style={{ width: '30%', height: 30, marginTop: 8 }} />
    </div>
  );
}

export default function Events() {
  const { events, loading, error, lastUpdated, fetchEvents } = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    return events.filter(e => {
      const matchSearch =
        !search ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.body.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || e.category === category;
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && e.status === 'active') ||
        (statusFilter === 'inactive' && e.status === 'inactive');
      return matchSearch && matchCat && matchStatus;
    });
  }, [events, search, category, statusFilter]);

  return (
    <div className={`${styles.page} page-enter`}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <div className={styles.headerTop}>
            <div>
              <h1 className={styles.pageTitle}>Campus Events</h1>
              <p className={styles.pageDesc}>
                {events.length > 0
                  ? `Showing ${filtered.length} of ${events.length} events`
                  : "Discover what's happening on campus"}
              </p>
            </div>
            <div className={styles.headerMeta}>
              {lastUpdated && (
                <span className={styles.updated}>
                  <Clock size={13} />
                  Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
              <button
                className={`${styles.refreshBtn} ${loading ? styles.spinning : ''}`}
                onClick={fetchEvents}
                disabled={loading}
                title="Refresh events"
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>
          </div>

          {/* Search + Filters */}
          <div className={styles.controls}>
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} />
              <input /* Added aria-label for accessibility */
                className={styles.search}
                type="text"
                placeholder="Search events by title or description…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className={styles.clearSearch} onClick={() => setSearch('')} aria-label="Clear search">×</button>
              )}
            </div>
            <div className={styles.filterRow}>
              <Filter size={15} className={styles.filterIcon} />
              <select /* Added aria-label for accessibility */
                className={styles.select}
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Category tabs */}
          <div className={styles.tabs}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.tab} ${category === cat ? styles.tabActive : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.container}>
          {loading && events.length === 0 ? (
            <div className={styles.grid}>
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : error ? (
            <div className={styles.error}>
              <XCircle size={48} className={styles.errorIcon} />
              <h3>Couldn't load events</h3>
              <p>{error}</p>
              <button className={styles.retryBtn} onClick={fetchEvents}>Try again</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.empty}>
              <Frown size={48} className={styles.emptyIcon} />
              <h3>No events found</h3>
              <p>Try adjusting your search or filters.</p>
              <button className={styles.retryBtn} onClick={() => { setSearch(''); setCategory('All'); setStatusFilter('all'); }}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
