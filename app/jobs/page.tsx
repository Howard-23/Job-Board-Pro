'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { jobs as allJobs } from '@/data/jobs';
import { filterJobs, sortJobs, defaultFilters, jobTypes, experienceLevels, locations } from '@/lib/filterLogic';
import { getSavedJobs, toggleSavedJob, isJobSaved } from '@/lib/storage';
import { Job, JobFilters, SortOption } from '@/lib/types';
import styles from './page.module.css';

export default function JobsPage() {
  const [filters, setFilters] = useState<JobFilters>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSavedJobs(getSavedJobs());
    setLoading(false);
  }, []);

  const filteredJobs = useMemo(() => {
    const filtered = filterJobs(allJobs, filters);
    return sortJobs(filtered, sortBy);
  }, [filters, sortBy]);

  const handleFilterChange = (key: keyof JobFilters, value: string | number | string[]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleToggleSave = (jobId: string) => {
    const isSaved = toggleSavedJob(jobId);
    setSavedJobs(prev => 
      isSaved ? [...prev, jobId] : prev.filter(id => id !== jobId)
    );
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}K - $${(max / 1000).toFixed(0)}K`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Find your next job</h1>
              <p className={styles.subtitle}>
                {filteredJobs.length} jobs available
              </p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className={styles.searchSection}>
            <div className={styles.searchBar}>
              <Input
                placeholder="Search jobs, companies, locations..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9 17A8 8 0 109 1a8 8 0 000 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                }
              />
            </div>
            <Button 
              variant="secondary" 
              className={styles.filterToggle}
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2 5h16M5 10h10M8 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Filters
            </Button>
          </div>

          <div className={styles.content}>
            {/* Filters Sidebar */}
            <aside className={`${styles.sidebar} ${mobileFiltersOpen ? styles.open : ''}`}>
              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Job Type</h3>
                <div className={styles.filterOptions}>
                  {jobTypes.map(type => (
                    <label key={type} className={styles.checkbox}>
                      <input
                        type="checkbox"
                        checked={filters.type.includes(type)}
                        onChange={(e) => {
                          const newTypes = e.target.checked
                            ? [...filters.type, type]
                            : filters.type.filter(t => t !== type);
                          handleFilterChange('type', newTypes);
                        }}
                      />
                      <span className={styles.checkmark}></span>
                      {type.replace('-', ' ')}
                    </label>
                  ))}
                </div>
              </div>

              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Remote</h3>
                <div className={styles.filterOptions}>
                  {['all', 'remote', 'onsite', 'hybrid'].map(option => (
                    <label key={option} className={styles.radio}>
                      <input
                        type="radio"
                        name="remote"
                        checked={filters.remote === option}
                        onChange={() => handleFilterChange('remote', option)}
                      />
                      <span className={styles.radiomark}></span>
                      {option === 'all' ? 'All' : option.charAt(0).toUpperCase() + option.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Experience</h3>
                <div className={styles.filterOptions}>
                  {experienceLevels.map(level => (
                    <label key={level} className={styles.checkbox}>
                      <input
                        type="checkbox"
                        checked={filters.experience.includes(level)}
                        onChange={(e) => {
                          const newExp = e.target.checked
                            ? [...filters.experience, level]
                            : filters.experience.filter(e => e !== level);
                          handleFilterChange('experience', newExp);
                        }}
                      />
                      <span className={styles.checkmark}></span>
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Location</h3>
                <select
                  className={styles.select}
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                >
                  <option value="">All Locations</option>
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <Button variant="ghost" onClick={clearFilters} className={styles.clearBtn}>
                Clear all filters
              </Button>
            </aside>

            {/* Jobs List */}
            <div className={styles.jobsSection}>
              <div className={styles.sortBar}>
                <span className={styles.resultCount}>{filteredJobs.length} jobs</span>
                <select
                  className={styles.sortSelect}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                >
                  <option value="newest">Newest First</option>
                  <option value="salary-high">Highest Salary</option>
                  <option value="salary-low">Lowest Salary</option>
                </select>
              </div>

              {loading ? (
                <div className={styles.jobsList}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              ) : filteredJobs.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>🔍</div>
                  <h3>No jobs found</h3>
                  <p>Try adjusting your filters or search terms</p>
                  <Button onClick={clearFilters}>Clear Filters</Button>
                </div>
              ) : (
                <div className={styles.jobsList}>
                  {filteredJobs.map((job) => (
                    <Card key={job.id} variant="interactive" padding="lg" className={styles.jobCard}>
                      <div className={styles.jobHeader}>
                        <img 
                          src={job.company.logo} 
                          alt={job.company.name}
                          className={styles.jobLogo}
                        />
                        <div className={styles.jobInfo}>
                          <Link href={`/jobs/${job.slug}`}>
                            <h3 className={styles.jobTitle}>{job.title}</h3>
                          </Link>
                          <Link href={`/companies/${job.company.slug}`}>
                            <p className={styles.jobCompany}>{job.company.name}</p>
                          </Link>
                        </div>
                        <button
                          className={`${styles.saveBtn} ${savedJobs.includes(job.id) ? styles.saved : ''}`}
                          onClick={() => handleToggleSave(job.id)}
                          aria-label={savedJobs.includes(job.id) ? 'Unsave job' : 'Save job'}
                        >
                          <svg width="20" height="20" viewBox="0 0 20 20" fill={savedJobs.includes(job.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                            <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/>
                          </svg>
                        </button>
                      </div>
                      
                      <div className={styles.jobMeta}>
                        <span>📍 {job.location}</span>
                        <span>💰 {formatSalary(job.salary.min, job.salary.max)}</span>
                        <span>📅 {formatDate(job.postedAt)}</span>
                      </div>
                      
                      <div className={styles.jobTags}>
                        <Badge variant={job.remote as 'remote' | 'onsite' | 'hybrid'} size="sm">
                          {job.remote}
                        </Badge>
                        <Badge size="sm">{job.type.replace('-', ' ')}</Badge>
                        <Badge size="sm">{job.experience}</Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

