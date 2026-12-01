export interface SavedLabProgress {
  completedExperiments: Record<string, any>; // theoryId -> results
  completedQuizzes: Record<string, { score: number; total: number; passed: boolean }>;
  activeTheoryId: string;
}

const STORAGE_KEY = 'nudgelab_progress_v1';

export function getStoredProgress(): SavedLabProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to parse lab progress', e);
  }
  return {
    completedExperiments: {},
    completedQuizzes: {},
    activeTheoryId: 'planned-behavior'
  };
}

export function saveStoredProgress(progress: SavedLabProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save lab progress', e);
  }
}
