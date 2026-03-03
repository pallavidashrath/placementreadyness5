import type { AnalysisResult, HistoryEntry } from '../types/analysis';

const STORAGE_KEY = 'placement_readiness_history';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function saveAnalysis(result: AnalysisResult): void {
  try {
    const history = getHistory();
    history.unshift(result); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save analysis:', error);
  }
}

export function getHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as HistoryEntry[];
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
}

export function getHistoryItem(id: string): HistoryEntry | null {
  try {
    const history = getHistory();
    return history.find((item) => item.id === id) || null;
  } catch (error) {
    console.error('Failed to get history item:', error);
    return null;
  }
}

export function deleteHistoryItem(id: string): void {
  try {
    const history = getHistory();
    const filtered = history.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete history item:', error);
  }
}

export function getLatestAnalysis(): HistoryEntry | null {
  try {
    const history = getHistory();
    return history.length > 0 ? history[0] : null;
  } catch (error) {
    console.error('Failed to get latest analysis:', error);
    return null;
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
}

export function updateHistoryItem(id: string, updates: Partial<HistoryEntry>): void {
  try {
    const history = getHistory();
    const index = history.findIndex((item) => item.id === id);
    if (index !== -1) {
      history[index] = { ...history[index], ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
  } catch (error) {
    console.error('Failed to update history item:', error);
  }
}
