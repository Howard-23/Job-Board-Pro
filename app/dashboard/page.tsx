'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import styles from './page.module.css';

// Mock data for dashboard
const mockPostedJobs = [
  { id: '1', title: 'Senior Frontend Engineer', views: 1247, applications: 45, status: 'active' },
  { id: '2', title: 'Technical Product Manager', views: 834, applications: 27, status: 'active' },
  { id: '14', title: 'Backend Engineer', views: 892, applications: 32, status: 'active' },
];

const mockApplications = [
  { id: '1', name: 'Alice Johnson', email: 'alice@email.com', job: 'Senior Frontend Engineer', date: '2024-01-15', status: 'pending' },
  { id: '2', name: 'Bob Smith', email: 'bob@email.com', job: 'Technical Product Manager', date: '2024-01-14', status: 'reviewing' },
  { id: '3', name: 'Carol Williams', email: 'carol@email.com', job: 'Senior Frontend Engineer', date: '2024-01-14', status: 'interview' },
  { id: '4', name: 'David Brown', email: 'david@email.com', job: 'Backend Engineer', date: '2024-01-13', status: 'pending' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>Employer Dashboard</h1>
            <Button>Post a Job</Button>
          </div>

          {/* Stats Cards */}
          <div className={styles.statsGrid}>
            <Card padding="lg">
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📄</span>
                <div className={styles.statContent}>
                  <span className={styles.statValue}>{mockPostedJobs.length}</span>
                  <span className={styles.statLabel}>Active Jobs</span>
                </div>
              </div>
            </Card>
            <Card padding="lg">
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📨</span>
                <div className={styles.statContent}>
                  <span className={styles.statValue}>156</span>
                  <span className={styles.statLabel}>Total Applications</span>
                </div>
              </div>
            </Card>
            <Card padding="lg">
              <div className={styles.statCard}>
                <span className={styles.statIcon}>👁️</span>
                <div className={styles.statContent}>
                  <span className={styles.statValue}>2,973</span>
                  <span className={styles.statLabel}>Total Views</span>
                </div>
              </div>
            </Card>
            <Card padding="lg">
              <div className={styles.statCard}>
                <span className={styles.statIcon}>⭐</span>
                <div className={styles.statContent}>
                  <span className={styles.statValue}>48</span>
                  <span className={styles.statLabel}>Saved by Candidates</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'overview' ? styles.active : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'jobs' ? styles.active : ''}`}
              onClick={() => setActiveTab('jobs')}
            >
              Posted Jobs
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'applications' ? styles.active : ''}`}
              onClick={() => setActiveTab('applications')}
            >
              Applications
            </button>
          </div>

          {/* Content */}
          <div className={styles.content}>
            {activeTab === 'overview' && (
              <div className={styles.overview}>
                <Card padding="lg">
                  <h3>Recent Applications</h3>
                  <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>Candidate</th>
                          <th>Position</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockApplications.slice(0, 3).map(app => (
                          <tr key={app.id}>
                            <td>{app.name}</td>
                            <td>{app.job}</td>
                            <td>{app.date}</td>
                            <td>
                              <Badge 
                                variant={
                                  app.status === 'interview' ? 'success' :
                                  app.status === 'reviewing' ? 'warning' : 'default'
                                }
                                size="sm"
                              >
                                {app.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'jobs' && (
              <Card padding="lg">
                <h3>Posted Jobs</h3>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Views</th>
                        <th>Applications</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockPostedJobs.map(job => (
                        <tr key={job.id}>
                          <td>{job.title}</td>
                          <td>{job.views}</td>
                          <td>{job.applications}</td>
                          <td>
                            <Badge variant="success" size="sm">Active</Badge>
                          </td>
                          <td>
                            <Button variant="ghost" size="sm">Edit</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {activeTab === 'applications' && (
              <Card padding="lg">
                <h3>All Applications</h3>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Candidate</th>
                        <th>Email</th>
                        <th>Position</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockApplications.map(app => (
                        <tr key={app.id}>
                          <td>{app.name}</td>
                          <td>{app.email}</td>
                          <td>{app.job}</td>
                          <td>{app.date}</td>
                          <td>
                            <Badge 
                              variant={
                                app.status === 'interview' ? 'success' :
                                app.status === 'reviewing' ? 'warning' : 'default'
                              }
                              size="sm"
                            >
                              {app.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

