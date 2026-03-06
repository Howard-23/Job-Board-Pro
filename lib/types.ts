export interface Company {
  id: string;
  slug: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  description: string;
  founded: number;
  website: string;
  benefits: string[];
  openPositions: number;
}

export interface Job {
  id: string;
  slug: string;
  title: string;
  company: Company;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  remote: 'remote' | 'onsite' | 'hybrid';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  experience: 'entry' | 'mid' | 'senior' | 'lead';
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  views: number;
  applications: number;
}

export interface JobFilters {
  search: string;
  location: string;
  remote: 'all' | 'remote' | 'onsite' | 'hybrid';
  salaryMin: number;
  salaryMax: number;
  type: string[];
  experience: string[];
  datePosted: string;
}

export type SortOption = 'newest' | 'salary-high' | 'salary-low' | 'relevance';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  coverLetter: string;
  appliedAt: string;
  status: 'pending' | 'reviewing' | 'interview' | 'rejected' | 'hired';
}

