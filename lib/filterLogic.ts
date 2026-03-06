import { Job, JobFilters, SortOption } from './types';

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  return jobs.filter(job => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        job.title.toLowerCase().includes(searchLower) ||
        job.company.name.toLowerCase().includes(searchLower) ||
        job.location.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Location filter
    if (filters.location && filters.location !== 'all') {
      if (!job.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
    }

    // Remote filter
    if (filters.remote && filters.remote !== 'all') {
      if (job.remote !== filters.remote) {
        return false;
      }
    }

    // Salary filter
    if (filters.salaryMin > 0) {
      if (job.salary.min < filters.salaryMin) {
        return false;
      }
    }
    if (filters.salaryMax < 300000) {
      if (job.salary.max > filters.salaryMax) {
        return false;
      }
    }

    // Type filter
    if (filters.type.length > 0) {
      if (!filters.type.includes(job.type)) {
        return false;
      }
    }

    // Experience filter
    if (filters.experience.length > 0) {
      if (!filters.experience.includes(job.experience)) {
        return false;
      }
    }

    // Date posted filter
    if (filters.datePosted && filters.datePosted !== 'all') {
      const now = new Date();
      const jobDate = new Date(job.postedAt);
      const diffDays = Math.floor((now.getTime() - jobDate.getTime()) / (1000 * 60 * 60 * 24));

      switch (filters.datePosted) {
        case '24h':
          if (diffDays > 1) return false;
          break;
        case '7d':
          if (diffDays > 7) return false;
          break;
        case '30d':
          if (diffDays > 30) return false;
          break;
      }
    }

    return true;
  });
}

export function sortJobs(jobs: Job[], sortOption: SortOption): Job[] {
  const sortedJobs = [...jobs];

  switch (sortOption) {
    case 'newest':
      return sortedJobs.sort((a, b) => 
        new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
    case 'salary-high':
      return sortedJobs.sort((a, b) => b.salary.max - a.salary.max);
    case 'salary-low':
      return sortedJobs.sort((a, b) => a.salary.min - b.salary.min);
    case 'relevance':
    default:
      return sortedJobs;
  }
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

export const defaultFilters: JobFilters = {
  search: '',
  location: '',
  remote: 'all',
  salaryMin: 0,
  salaryMax: 300000,
  type: [],
  experience: [],
  datePosted: 'all'
};

export const jobTypes = ['full-time', 'part-time', 'contract', 'internship'];
export const experienceLevels = ['entry', 'mid', 'senior', 'lead'];
export const remoteOptions = ['all', 'remote', 'onsite', 'hybrid'];
export const datePostedOptions = ['all', '24h', '7d', '30d'];
export const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Austin, TX',
  'Boston, MA',
  'Chicago, IL',
  'Seattle, WA',
  'Denver, CO',
  'Los Angeles, CA',
  'Portland, OR',
  'Detroit, MI',
  'Houston, TX',
  'Washington, DC'
];

