import Link from 'next/link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#6366F1"/>
                <path d="M8 12h6v8H8v-8zm10 0h6v8h-6v-8zM8 8h16v2H8V8z" fill="white"/>
              </svg>
              <span>JobBoard Pro</span>
            </Link>
            <p className={styles.tagline}>
              Find your dream job with the world's best hiring platform.
            </p>
          </div>

          <div className={styles.links}>
            <h4>For Job Seekers</h4>
            <Link href="/jobs">Browse Jobs</Link>
            <Link href="/companies">Companies</Link>
            <Link href="/jobs">Salaries</Link>
            <Link href="/jobs">Remote Jobs</Link>
          </div>

          <div className={styles.links}>
            <h4>For Employers</h4>
            <Link href="/dashboard">Post a Job</Link>
            <Link href="/dashboard">Pricing</Link>
            <Link href="/dashboard">Solutions</Link>
            <Link href="/dashboard">Enterprise</Link>
          </div>

          <div className={styles.links}>
            <h4>Resources</h4>
            <Link href="/style-guide">Style Guide</Link>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; 2024 JobBoard Pro. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

