import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Users, Zap, TrendingUp, Star, MapPin, CheckCircle } from 'lucide-react';
import { useEvents } from '../context/AppContext';
import styles from './Home.module.css';

const FEATURES = [
  {
    icon: <CalendarDays size={22} />,
    title: 'Discover Events',
    desc: 'Browse all campus events — workshops, seminars, sports, and social gatherings in one place.',
    color: 'accent',
  },
  {
    icon: <Users size={22} />,
    title: 'Connect with Peers',
    desc: 'Find events that match your interests and meet fellow students who share your passions.',
    color: 'blue',
  },
  {
    icon: <Zap size={22} />,
    title: 'Real-Time Updates',
    desc: 'Stay in the loop with live event status and the latest campus announcements.',
    color: 'green',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Track & Manage',
    desc: 'Organizers can manage events from a powerful dashboard with real-time analytics.',
    color: 'amber',
  },
];

const HIGHLIGHTS = [
  { label: 'Events This Month', value: '48+', icon: <CalendarDays size={18} /> },
  { label: 'Active Students', value: '1.2k', icon: <Users size={18} /> },
  { label: 'Campus Locations', value: '12', icon: <MapPin size={18} /> },
  { label: 'Avg. Rating', value: '4.9', icon: <Star size={18} /> },
];

export default function Home() {
  const { events, loading } = useEvents();
  const activeEvents = events.filter(e => e.status === 'active');

  return (
    <div className={`${styles.page} page-enter`}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
          <div className={styles.heroGrid} />
        </div>
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            <span className={styles.heroBadgeDot} />
            Campus Life, Elevated
          </div>
          <h1 className={styles.heroTitle}>
            Your Campus.<br />
            <span className={styles.heroAccent}>Your Events.</span><br />
            All in One Place.
          </h1>
          <p className={styles.heroDesc}>
            Discover, join, and manage campus events effortlessly. From academic workshops
            to social mixers — Campus Event keeps you connected with what matters.
          </p>
          <div className={styles.heroCta}>
            <Link to="/events" className={styles.ctaPrimary}>
              Explore Events
              <ArrowRight size={17} />
            </Link>
            <Link to="/login" className={styles.ctaSecondary}>
              Get Started →
            </Link>
          </div>
          <div className={styles.heroStats}>
            {HIGHLIGHTS.map(h => (
              <div key={h.label} className={styles.heroStat}>
                <span className={styles.heroStatIcon}>{h.icon}</span>
                <div>
                  <div className={styles.heroStatValue}>{h.value}</div>
                  <div className={styles.heroStatLabel}>{h.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Everything You Need</h2>
            <p className={styles.sectionDesc}>
              A complete platform for students and organizers to connect around campus events.
            </p>
          </div>
          <div className={styles.featuresGrid}>
            {FEATURES.map(f => (
              <div key={f.title} className={`${styles.featureCard} ${styles[`feature_${f.color}`]}`}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Events Preview */}
      {!loading && activeEvents.length > 0 && (
        <section className={styles.preview}>
          <div className={styles.container}>
            <div className={styles.previewHead}>
              <div>
                <h2 className={styles.sectionTitle}>Happening Now</h2>
                <p className={styles.sectionDesc}>{activeEvents.length} active events on campus</p>
              </div>
              <Link to="/events" className={styles.viewAll}>
                View all events <ArrowRight size={15} />
              </Link>
            </div>
            <div className={styles.previewCards}> {/* Changed to previewCards */}
              {activeEvents.slice(0, 3).map(event => (
                <Link key={event.id} to={`/events/${event.id}`} className={styles.previewCard}>
                  <div className={styles.previewCategory}>{event.category}</div>
                  <h4 className={styles.previewTitle}>{event.title}</h4>
                  <p className={styles.previewBody}>{event.body?.slice(0, 80)}…</p>
                  <span className={styles.previewLink}>Learn more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Loading Skeleton for Active Events Preview */}
      {loading && (
        <section className={styles.preview}>
          <div className={styles.container}>
            <div className={styles.previewHead}>
              <div>
                <h2 className={styles.sectionTitle}>Happening Now</h2>
                <p className={styles.sectionDesc}>Loading active events...</p>
              </div>
              <div className={`${styles.viewAll} ${styles.skeletonButton}`} />
            </div>
            <div className={styles.previewCards}>
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`${styles.previewCard} ${styles.skeletonCard}`}>
                  <div className={`${styles.previewCategory} ${styles.skeletonText}`} style={{ width: '60px', height: '20px' }} />
                  <div className={`${styles.previewTitle} ${styles.skeletonText}`} style={{ width: '80%', height: '24px' }} />
                  <div className={`${styles.previewBody} ${styles.skeletonText}`} style={{ width: '90%', height: '16px' }} />
                  <div className={`${styles.previewBody} ${styles.skeletonText}`} style={{ width: '70%', height: '16px' }} />
                  <div className={`${styles.previewLink} ${styles.skeletonText}`} style={{ width: '100px', height: '16px', marginTop: '10px' }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty State for Active Events Preview */}
      {!loading && activeEvents.length === 0 && (
        <section className={styles.preview}>
          <div className={styles.container}>
            <div className={styles.emptyState}>
              <CheckCircle size={48} className={styles.emptyStateIcon} />
              <h3 className={styles.emptyStateTitle}>No active events right now!</h3>
              <p className={styles.emptyStateDesc}>Check back later or explore all events.</p>
              <Link to="/events" className={styles.ctaPrimary}>
                Browse All Events <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className={styles.banner}>
        <div className={styles.container}>
          <div className={styles.bannerInner}>
            <div>
              <h2 className={styles.bannerTitle}>Ready to get involved?</h2>
              <p className={styles.bannerDesc}>Join thousands of students making the most of campus life.</p>
            </div>
            <div className={styles.bannerActions}>
              <Link to="/events" className={styles.ctaPrimary}>
                Browse Events <ArrowRight size={16} />
              </Link>
              <Link to="/login" className={styles.bannerLogin}>Sign in as Organizer</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
