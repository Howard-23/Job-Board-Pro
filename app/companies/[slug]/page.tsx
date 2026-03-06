'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { getCompanyBySlug } from '@/data/companies';
import { getJobsByCompany } from '@/data/jobs';
import { Company, Job } from '@/lib/types';
import styles from './page.module.css';

export default function CompanyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [company, setCompany] = useState<Company | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    if (slug) {
      const foundCompany = getCompanyBySlug(slug);
      if (foundCompany) {
        setCompany(foundCompany);
        setJobs(getJobsByCompany(foundCompany.id));
      }
    }
  }, [slug]);

  if (!company) {
    return (
      <>
        <Navbar />
        <main className={styles.main}>
          <div className={styles.notFound}>
            <h1>Company not found</h1>
            <Link href="/companies">
              <Button>Browse Companies</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <img src={company.logo} alt={company.name} className={styles.logo} />
            <div className={styles.headerInfo}>
              <h1 className={styles.title}>{company.name}</h1>
              <p className={styles.industry}>{company.industry}</p>
              <div className={styles.meta}>
                <span>📍 {company.location}</span>
                <span>👥 {company.size} employees</span>
                <span>📅 Founded {company.founded}</span>
              </div>
            </div>
            <Button variant="secondary">Visit Website</Button>
          </div>

          <div className={styles.content}>
            <div className={styles.mainContent}>
              <section className={styles.section}>
                <h2>About {company.name}</h2>
                <p className={styles.description}>{company.description}</p>
              </section>

              <section className={styles.section}>
                <h2>Open Positions ({jobs.length})</h2>
                {jobs.length === 0 ? (
                  <p className={styles.noJobs}>No open positions at the moment.</p>
                ) : (
                  <div className={styles.jobsList}>
                    {jobs.map(job => (
                      <Link key={job.id} href={`/jobs/${job.slug}`}>
                        <Card variant="interactive" padding="lg" className={styles.jobCard}>
                          <div className={styles.jobHeader}>
                            <h3>{job.title}</h3>
                            <Badge variant={job.remote as 'remote' | 'onsite' | 'hybrid'} size="sm">
                              {job.remote}
                            </Badge>
                          </div>
                          <div className={styles.jobMeta}>
                            <span>📍 {job.location}</span>
                            <span>💰 ${(job.salary.min / 1000).toFixed(0)}K - ${(job.salary.max / 1000).toFixed(0)}K</span>
                            <span>📋 {job.type}</span>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </div>

            <aside className={styles.sidebar}>
              <Card padding="lg">
                <h3>Company Stats</h3>
                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{company.openPositions}</span>
                    <span className={styles.statLabel}>Open Positions</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{company.size}</span>
                    <span className={styles.statLabel}>Employees</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{company.founded}</span>
                    <span className={styles.statLabel}>Founded</span>
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <h3>Benefits</h3>
                <ul className={styles.benefitsList}>
                  {company.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

