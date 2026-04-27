import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Hash, Tag, CheckCircle, XCircle } from 'lucide-react';
import { useEvents } from '../context/AppContext';
import styles from './EventDetails.module.css';

const CATEGORY_COLORS = {
  Workshop: 'amber', Seminar: 'blue', Social: 'green',
  Sports: 'red', Academic: 'blue', Cultural: 'purple', Tech: 'teal',
};

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, loading } = useEvents();

  const event = events.find(e => String(e.id) === id);

  if (loading && !event) {
    return (
      <div className={`${styles.page} page-enter`}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <div className="spinner" />
            <p>Loading event details…</p>
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className={`${styles.page} page-enter`}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>404</div>
            <h2>Event Not Found</h2>
            <p>This event doesn't exist or may have been removed.</p>
            <button className={styles.backBtn} onClick={() => navigate('/events')}>
              <ArrowLeft size={16} />
              Back to Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  const colorKey = CATEGORY_COLORS[event.category] || 'blue';
  const isActive = event.status === 'active';

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.container}>
        {/* Back */}
        <button className={styles.back} onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          Back to Events
        </button>

        <div className={styles.layout}>
          {/* Main content */}
          <article className={styles.main}>
            <div className={styles.mainHeader}>
              <span className={`${styles.badge} ${styles[`badge_${colorKey}`]}`}>
                <Tag size={12} />
                {event.category}
              </span>
              <span className={`${styles.status} ${isActive ? styles.active : styles.inactive}`}>
                {isActive
                  ? <><CheckCircle size={13} /> Active</>
                  : <><XCircle size={13} /> Inactive</>
                }
              </span>
            </div>

            <h1 className={styles.title}>{event.title}</h1>

            <div className={styles.divider} />

            <div className={styles.section}>
              <h2 className={styles.sectionLabel}>About this Event</h2>
              <p className={styles.body}>{event.body}</p>
              <p className={styles.body} style={{ marginTop: 16 }}>
                Join us for this exciting campus event designed to bring students together
                and foster a spirit of collaboration and learning. Whether you're a first-year
                student or a seasoned senior, there's something here for everyone.
              </p>
            </div>

            <div className={styles.divider} />

            <div className={styles.section}>
              <h2 className={styles.sectionLabel}>What to Expect</h2>
              <ul className={styles.expectList}>
                <li>Interactive sessions and hands-on activities</li>
                <li>Networking opportunities with fellow students</li>
                <li>Guidance from faculty and senior students</li>
                <li>Refreshments and casual socializing</li>
              </ul>
            </div>
          </article>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Event Details</h3>

              <div className={styles.infoRow}>
                <Hash size={15} className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Event ID</div>
                  <div className={styles.infoValue}>#{event.id}</div>
                </div>
              </div>

              {event.date && (
                <div className={styles.infoRow}>
                  <Calendar size={15} className={styles.infoIcon} />
                  <div>
                    <div className={styles.infoLabel}>Date</div>
                    <div className={styles.infoValue}>{event.date}</div>
                  </div>
                </div>
              )}

              <div className={styles.infoRow}>
                <Users size={15} className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Attendees</div>
                  <div className={styles.infoValue}>{event.attendees} registered</div>
                </div>
              </div>

              <div className={styles.infoRow}>
                <Tag size={15} className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Category</div>
                  <div className={styles.infoValue}>{event.category}</div>
                </div>
              </div>
            </div>

            <button className={styles.registerBtn}>
              Register for This Event
            </button>

            <button
              className={styles.shareBtn}
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
              }}
            >
              Share Event Link
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
