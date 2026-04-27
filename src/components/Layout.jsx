import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.root}>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2025 CampusSync</span>
          <span className={styles.dot}>·</span>
          <span>Built for campus life</span>
        </div>
      </footer>
    </div>
  );
}
