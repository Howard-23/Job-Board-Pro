import Link from 'next/link';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { getFeaturedJobs } from '@/data/jobs';
import { getFeaturedCompanies } from '@/data/companies';
import styles from './page.module.css';

export default function HomePage() {
  const featuredJobs = getFeaturedJobs();
  const featuredCompanies = getFeaturedCompanies();

  const categories = [
    { name: 'Software Engineering', icon: '💻', count: 2340 },
    { name: 'Product Design', icon: '🎨', count: 890 },
    { name: 'Data Science', icon: '📊', count: 567 },
    { name: 'Marketing', icon: '📢', count: 1234 },
    { name: 'Sales', icon: '💰', count: 987 },
    { name: 'DevOps', icon: '🔧', count: 456 },
  ];

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <Badge variant="info">Trusted by 10,000+ companies</Badge>
            <h1 className={styles.heroTitle}>
              Find your <span className={styles.highlight}>dream job</span> today
            </h1>
            <p className={styles.heroSubtitle}>
              Discover thousands of opportunities from the world's best companies. 
              Your next career move starts here.
            </p>
            <div className={styles.heroCta}>
              <Link href="/jobs">
                <Button size="lg">Browse Jobs</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="lg">Post a Job</Button>
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>50K+</span>
                <span className={styles.statLabel}>Active Jobs</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>10K+</span>
                <span className={styles.statLabel}>Companies</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>100K+</span>
                <span className={styles.statLabel}>Jobs Filled</span>
              </div>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <div className={styles.heroCardAvatar} />
                <div>
                  <div className={styles.heroCardTitle}>Senior Frontend Engineer</div>
                  <div className={styles.heroCardCompany}>TechFlow</div>
                </div>
              </div>
              <div className={styles.heroCardTags}>
                <Badge variant="remote">Remote</Badge>
                <Badge>$150K - $200K</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className={styles.categories}>
          <div className={styles.sectionHeader}>
            <h2>Browse by category</h2>
            <p>Find jobs in your area of expertise</p>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((category) => (
              <Link key={category.name} href={`/jobs?search=${category.name}`}>
                <Card variant="interactive" padding="lg" className={styles.categoryCard}>
                  <span className={styles.categoryIcon}>{category.icon}</span>
                  <h3 className={styles.categoryName}>{category.name}</h3>
                  <p className={styles.categoryCount}>{category.count} jobs</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Jobs Section */}
        <section className={styles.featuredJobs}>
          <div className={styles.sectionHeader}>
            <h2>Featured jobs</h2>
            <Link href="/jobs">
              <Button variant="ghost">View all jobs →</Button>
            </Link>
          </div>
          <div className={styles.jobGrid}>
            {featuredJobs.slice(0, 6).map((job) => (
              <Link key={job.id} href={`/jobs/${job.slug}`}>
                <Card variant="interactive" padding="lg" className={styles.jobCard}>
                  <div className={styles.jobCardHeader}>
                    <img 
                      src={job.company.logo} 
                      alt={job.company.name}
                      className={styles.jobCardLogo}
                    />
                    <div>
                      <h3 className={styles.jobCardTitle}>{job.title}</h3>
                      <p className={styles.jobCardCompany}>{job.company.name}</p>
                    </div>
                  </div>
                  <div className={styles.jobCardMeta}>
                    <span>📍 {job.location}</span>
                    <span>💰 ${(job.salary.min / 1000).toFixed(0)}K - ${(job.salary.max / 1000).toFixed(0)}K</span>
                  </div>
                  <div className={styles.jobCardTags}>
                    <Badge variant={job.remote as 'remote' | 'onsite' | 'hybrid'} size="sm">
                      {job.remote}
                    </Badge>
                    <Badge size="sm">{job.type}</Badge>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Companies Section */}
        <section className={styles.companies}>
          <div className={styles.sectionHeader}>
            <h2>Top companies hiring</h2>
            <Link href="/companies">
              <Button variant="ghost">View all companies →</Button>
            </Link>
          </div>
          <div className={styles.companyGrid}>
            {featuredCompanies.map((company) => (
              <Link key={company.id} href={`/companies/${company.slug}`}>
                <Card variant="interactive" padding="lg" className={styles.companyCard}>
                  <img 
                    src={company.logo} 
                    alt={company.name}
                    className={styles.companyLogo}
                  />
                  <h3 className={styles.companyName}>{company.name}</h3>
                  <p className={styles.companyIndustry}>{company.industry}</p>
                  <div className={styles.companyMeta}>
                    <span>{company.size} employees</span>
                    <span>•</span>
                    <span>{company.openPositions} open positions</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2>Ready to find your next opportunity?</h2>
            <p>Join thousands of job seekers who found their dream job on JobBoard Pro.</p>
            <div className={styles.ctaButtons}>
              <Link href="/jobs">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="lg">Post a Job</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

