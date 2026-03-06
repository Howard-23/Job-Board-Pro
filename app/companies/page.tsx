'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/blocks/Navbar';
import { Footer } from '@/components/blocks/Footer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { companies as allCompanies, getAllIndustries } from '@/data/companies';
import styles from './page.module.css';

export default function CompaniesPage() {
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  
  const industries = getAllIndustries();

  const filteredCompanies = useMemo(() => {
    return allCompanies.filter(company => {
      const matchesSearch = !search || 
        company.name.toLowerCase().includes(search.toLowerCase()) ||
        company.industry.toLowerCase().includes(search.toLowerCase());
      
      const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry;
      
      return matchesSearch && matchesIndustry;
    });
  }, [search, selectedIndustry]);

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>Explore companies</h1>
            <p className={styles.subtitle}>
              Find your next employer from {allCompanies.length} companies
            </p>
          </div>

          <div className={styles.filters}>
            <div className={styles.searchBar}>
              <Input
                placeholder="Search companies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9 17A8 8 0 109 1a8 8 0 000 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                }
              />
            </div>
            <select
              className={styles.industrySelect}
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
            >
              <option value="">All Industries</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
          </div>

          {filteredCompanies.length === 0 ? (
            <div className={styles.emptyState}>
              <h3>No companies found</h3>
              <p>Try adjusting your search or filters</p>
              <Button onClick={() => { setSearch(''); setSelectedIndustry(''); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredCompanies.map(company => (
                <Link key={company.id} href={`/companies/${company.slug}`}>
                  <Card variant="interactive" padding="lg" className={styles.companyCard}>
                    <img 
                      src={company.logo} 
                      alt={company.name}
                      className={styles.logo}
                    />
                    <h3 className={styles.companyName}>{company.name}</h3>
                    <p className={styles.industry}>{company.industry}</p>
                    <div className={styles.meta}>
                      <span>📍 {company.location}</span>
                      <span>👥 {company.size} employees</span>
                    </div>
                    <div className={styles.positions}>
                      <span className={styles.positionCount}>{company.openPositions}</span> open positions
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

