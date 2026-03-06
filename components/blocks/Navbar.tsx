import Link from 'next/link';
import styles from './Navbar.module.css';

export function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#6366F1"/>
            <path d="M8 12h6v8H8v-8zm10 0h6v8h-6v-8zM8 8h16v2H8V8z" fill="white"/>
          </svg>
          <span>JobBoard Pro</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link href="/jobs" className={styles.navLink}>
            Find Jobs
          </Link>
          <Link href="/companies" className={styles.navLink}>
            Companies
          </Link>
          <Link href="/dashboard" className={styles.navLink}>
            For Employers
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/dashboard">
            <button className={styles.postJobBtn}>
              Post a Job
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}

