'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { getJobBySlug, getSimilarJobs } from '@/data/jobs';
import { Job } from '@/lib/types';
import { getSavedJobs, toggleSavedJob, isJobSaved } from '@/lib/storage';
import styles from './page.module.css';

export default function JobDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [job, setJob] = useState<Job | null>(null);
  const [similarJobs, setSimilarJobs] = useState<Job[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicationSent, setApplicationSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: ''
  });

  useEffect(() => {
    if (slug) {
      const foundJob = getJobBySlug(slug);
      if (foundJob) {
        setJob(foundJob);
        setSimilarJobs(getSimilarJobs(foundJob.id));
        setIsSaved(isJobSaved(foundJob.id));
      }
    }
  }, [slug]);

  const handleToggleSave = () => {
    if (job) {
      const newState = toggleSavedJob(job.id);
      setIsSaved(newState);
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSent(true);
    setTimeout(() => {
      setApplyModalOpen(false);
      setApplicationSent(false);
      setFormData({ name: '', email: '', phone: '', coverLetter: '' });
    }, 2000);
  };

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}K - $${(max / 1000).toFixed(0)}K`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!job) {
    return (
      <>
        <Navbar />
        <main className={styles.main}>
          <div className={styles.notFound}>
            <h1>Job not found</h1>
            <Link href="/jobs">
              <Button>Browse Jobs</Button>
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
          {/* Job Header */}
          <div className={styles.header}>
            <div className={styles.headerMain}>
              <img 
                src={job.company.logo} 
                alt={job.company.name}
                className={styles.logo}
              />
              <div className={styles.headerInfo}>
                <h1 className={styles.title}>{job.title}</h1>
                <Link href={`/companies/${job.company.slug}`} className={styles.companyLink}>
                  {job.company.name}
                </Link>
                <div className={styles.meta}>
                  <span>📍 {job.location}</span>
                  <span>💰 {formatSalary(job.salary.min, job.salary.max)}</span>
                  <span>📅 Posted {formatDate(job.postedAt)}</span>
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <Button variant="secondary" onClick={handleToggleSave}>
                {isSaved ? 'Saved' : 'Save Job'}
              </Button>
              <Button onClick={() => setApplyModalOpen(true)}>
                Apply Now
              </Button>
            </div>
          </div>

          <div className={styles.content}>
            {/* Main Content */}
            <div className={styles.mainContent}>
              <div className={styles.tags}>
                <Badge variant={job.remote as 'remote' | 'onsite' | 'hybrid'}>
                  {job.remote}
                </Badge>
                <Badge>{job.type.replace('-', ' ')}</Badge>
                <Badge>{job.experience} level</Badge>
              </div>

              <section className={styles.section}>
                <h2>About this role</h2>
                <div className={styles.description}>
                  {job.description.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </section>

              <section className={styles.section}>
                <h2>Requirements</h2>
                <ul className={styles.list}>
                  {job.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </section>

              <section className={styles.section}>
                <h2>Benefits</h2>
                <ul className={styles.list}>
                  {job.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <Card padding="lg">
                <h3 className={styles.sidebarTitle}>Company</h3>
                <Link href={`/companies/${job.company.slug}`} className={styles.companyPreview}>
                  <img 
                    src={job.company.logo} 
                    alt={job.company.name}
                    className={styles.companyLogo}
                  />
                  <div>
                    <h4>{job.company.name}</h4>
                    <p>{job.company.industry}</p>
                  </div>
                </Link>
                <div className={styles.companyStats}>
                  <div>
                    <span className={styles.statValue}>{job.company.size}</span>
                    <span className={styles.statLabel}>Employees</span>
                  </div>
                  <div>
                    <span className={styles.statValue}>{job.company.openPositions}</span>
                    <span className={styles.statLabel}>Open Jobs</span>
                  </div>
                </div>
                <Link href={`/companies/${job.company.slug}`}>
                  <Button variant="secondary" fullWidth>View Company</Button>
                </Link>
              </Card>
            </aside>
          </div>

          {/* Similar Jobs */}
          {similarJobs.length > 0 && (
            <section className={styles.similarJobs}>
              <h2>Similar Jobs</h2>
              <div className={styles.similarJobsGrid}>
                {similarJobs.map(similarJob => (
                  <Link key={similarJob.id} href={`/jobs/${similarJob.slug}`}>
                    <Card variant="interactive" padding="lg">
                      <h4>{similarJob.title}</h4>
                      <p className={styles.similarCompany}>{similarJob.company.name}</p>
                      <div className={styles.similarMeta}>
                        <span>{similarJob.location}</span>
                        <span>•</span>
                        <span>{formatSalary(similarJob.salary.min, similarJob.salary.max)}</span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Apply Modal */}
      <Modal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        title={applicationSent ? '' : 'Apply for this position'}
        size="md"
      >
        {applicationSent ? (
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <h3>Application Sent!</h3>
            <p>Your application has been submitted successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmitApplication} className={styles.applyForm}>
            <Input
              label="Full Name"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <Input
              label="Phone (Optional)"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
            <Textarea
              label="Cover Letter"
              placeholder="Tell us why you're a great fit for this role..."
              value={formData.coverLetter}
              onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
              required
            />
            <Button type="submit" fullWidth>
              Submit Application
            </Button>
          </form>
        )}
      </Modal>
      <Footer />
    </>
  );
}

