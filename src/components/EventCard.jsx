import { Link } from 'react-router-dom';
import { Calendar, Users, ArrowRight, Tag } from 'lucide-react';
import styles from './EventCard.module.css';

const CATEGORY_COLORS = {
  Workshop: 'amber',
  Seminar: 'blue',
  Social: 'green',
  Sports: 'red',
  Academic: 'blue',
  Cultural: 'purple',
  Tech: 'teal',
};

export default function EventCard({ event, onDelete, onToggle, showActions = false }) {
  const colorKey = CATEGORY_COLORS[event.category] || 'blue';
  const isActive = event.status === 'active';

  return (
    <article className={`${styles.card} ${isActive ? '' : styles.inactive}`}>
      <div className={styles.header}>
        <span className={`${styles.badge} ${styles[`badge_${colorKey}`]}`}>
          <Tag size={11} />
          {event.category}
        </span>
        <span className={`${styles.status} ${isActive ? styles.statusActive : styles.statusInactive}`}>
          {isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <h3 className={styles.title}>{event.title}</h3>
      <p className={styles.body}>{event.body}</p>

      <div className={styles.meta}>
        {event.date && (
          <span className={styles.metaItem}>
            <Calendar size={13} />
            {event.date}
          </span>
        )}
        <span className={styles.metaItem}>
          <Users size={13} />
          {event.attendees ?? 0} attending
        </span>
      </div>

      <div className={styles.footer}>
        <Link to={`/events/${event.id}`} className={styles.viewBtn}>
          View Details
          <ArrowRight size={14} />
        </Link>

        {showActions && (
          <div className={styles.actions}>
            <button
              className={`${styles.actionBtn} ${isActive ? styles.toggleOff : styles.toggleOn}`}
              onClick={() => onToggle?.(event.id)}
              title={isActive ? 'Deactivate' : 'Activate'}
            >
              {isActive ? 'Deactivate' : 'Activate'}
            </button>
            <button
              className={`${styles.actionBtn} ${styles.deleteBtn}`}
              onClick={() => onDelete?.(event.id)}
              title="Delete event"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
