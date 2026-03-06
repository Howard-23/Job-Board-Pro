const SAVED_JOBS_KEY = 'jobboard_pro_saved_jobs';

export function getSavedJobs(): string[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const saved = localStorage.getItem(SAVED_JOBS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveJob(jobId: string): void {
  if (typeof window === 'undefined') return;
  
  const savedJobs = getSavedJobs();
  if (!savedJobs.includes(jobId)) {
    savedJobs.push(jobId);
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));
  }
}

export function removeSavedJob(jobId: string): void {
  if (typeof window === 'undefined') return;
  
  const savedJobs = getSavedJobs();
  const updated = savedJobs.filter(id => id !== jobId);
  localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(updated));
}

export function isJobSaved(jobId: string): boolean {
  const savedJobs = getSavedJobs();
  return savedJobs.includes(jobId);
}

export function toggleSavedJob(jobId: string): boolean {
  if (isJobSaved(jobId)) {
    removeSavedJob(jobId);
    return false;
  } else {
    saveJob(jobId);
    return true;
  }
}

