import { Application } from './types';

const STORAGE_KEY = 'postApplyCopilot_applications';
const VERSION_KEY = 'postApplyCopilot_version';
const CURRENT_VERSION = '2'; // Increment this when data structure changes

export const saveApplications = (applications: Application[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  } catch (error) {
    console.error('Failed to save applications:', error);
  }
};

export const loadApplications = (): Application[] | null => {
  try {
    const storedVersion = localStorage.getItem(VERSION_KEY);
    
    // If version doesn't match, clear old data
    if (storedVersion !== CURRENT_VERSION) {
      console.log('Data version mismatch, clearing old data');
      clearApplications();
      return null;
    }
    
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load applications:', error);
    return null;
  }
};

export const clearApplications = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(VERSION_KEY);
  } catch (error) {
    console.error('Failed to clear applications:', error);
  }
};
