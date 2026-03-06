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
        <main class={styles.main}>
          <div class={styles.notFound}>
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
      <main class={styles.main}>
        <div class={styles.container}>
          <div class={styles.header}>
            <img src={company.logo} alt={company.name} class={styles.logo} />
            <div class={styles.headerInfo}>
              <h1 class={styles.title}>{company.name}</h1>
              <p class={styles.industry}>{company.industry}</p>
              <div class={styles.meta}>
                <span>📍 {company.location}</span>
                <span>👥 {company.size} employees</span>
                <span>📅 Founded {company.founded}</span>
              </div>
            </div>
            <Button variant="secondary">Visit Website</Button>
          </div>

          <div class={styles.content}>
            <div class={styles.mainContent}>
              <section class={styles.section}>
                <h2>About {company.name}</h2>
                <p class={styles.description}>{company.description}</p>
              </section>

              <section class={styles.section}>
                <h2>Open Positions ({jobs.length})</h2>
                {jobs.length === 0 ? (
                  <p class={styles.noJobs}>No open positions at the moment.</p>
                ) : (
                  <div class={styles.jobsList}>
                    {jobs.map(job => (
                      <Link key={job.id} href={`/jobs/${job.slug}`}>
                        <Card variant="interactive" padding="lg" class={styles.jobCard}>
                          <div class={styles.jobHeader}>
                            <h3>{job.title}</h3>
                            <Badge variant={job.remote as 'remote' | 'onsite' | 'hybrid'} size="sm">
                              {job.remote}
                            </Badge>
                          </div>
                          <div class={styles.jobMeta}>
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

            <aside class={styles.sidebar}>
              <Card padding="lg">
                <h3>Company Stats</h3>
                <div class={styles.stats}>
                  <div class={styles.stat}>
                    <span class={styles.statValue}>{company.openPositions}</span>
                    <span class={styles.statLabel}>Open Positions</span>
                  </div>
                  <div class={styles.stat}>
                    <span class={styles.statValue}>{company.size}</span>
                    <span class={styles.statLabel}>Employees</span>
                  </div>
                  <div class={styles.stat}>
                    <span class={styles.statValue}>{company.founded}</span>
                    <span class={styles.statLabel}>Founded</span>
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <h3>Benefits</h3>
                <ul class={styles.benefitsList}>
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

