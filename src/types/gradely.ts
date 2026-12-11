/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CourseEntity {
  id: string;
  code: string;
  name: string;
  credits: number;
  targetMarks: number; // e.g. 85 for 'A' grade target
  colorHex?: string;
  isPreloaded?: boolean;
}

export interface AttendanceThreshold {
  min: number;
  pct: number;
}

export const DEFAULT_ATTENDANCE_THRESHOLDS: AttendanceThreshold[] = [
  { min: 12, pct: 100 },
  { min: 10, pct: 80 },
  { min: 8, pct: 60 },
  { min: 0, pct: 0 },
];

export interface ComponentEntity {
  id: string;
  courseId: string;
  name: string;
  weightage: number; // e.g. 20 for 20%
  marksObtained: number | null; // e.g. 18.0, null if pending/unevaluated
  maxMarks: number; // e.g. 20.0
  isEvaluated: boolean;
  notes?: string;
  isTutorialAttendance?: boolean;
  attendanceCount?: number;
  maxAttendance?: number; // e.g. 14 tutorials total
  thresholds?: AttendanceThreshold[];
}

export interface GradeCutoffEntity {
  id: string;
  courseId: string;
  gradeName: string; // e.g. "A", "A-", "B", "B-", "C", "D", "F"
  gradePoint: number; // 10, 9, 8, 7, 6, 4, 0
  minMarksRequired: number; // e.g. 85, 75, 65, 55, 45, 30, 0
  originalHistoricalMinMarks?: number; // Baseline previous year cutoff
}

export type VibrationLevel = 'off' | 'subtle' | 'normal';
export type SoundLevel = 'low' | 'medium' | 'high';

export interface UserPreferences {
  degreeTotalCredits?: number; // default 150
  pastCredits: number;
  pastCgpa: number;
  targetCgpa: number;
  predictionMode?: 'HISTORICAL_AVERAGE' | 'CONSERVATIVE' | 'OPTIMISTIC';
  soundEnabled?: boolean; // default true
  navSoundsEnabled?: boolean; // default true
  vibrationLevel?: VibrationLevel; // default 'subtle'
  soundLevel?: SoundLevel; // default 'low'
  hapticsEnabled?: boolean; // legacy migration
}

export type MarginStatus = 'SAFE' | 'TIGHT' | 'COMPROMISED';

export interface LossMarginCalculation {
  marksObtained: number; // Weighted marks obtained so far (0-100 scale)
  marksEvaluated: number; // Total weightage evaluated so far (0-100)
  marksLost: number; // marksEvaluated - marksObtained
  marksPending: number; // 100 - marksEvaluated
  maxAchievable: number; // 100 - marksLost
  targetMarks: number;
  remainingBuffer: number; // maxAchievable - targetMarks (buffer left to lose)
  status: MarginStatus; // SAFE (> 5%), TIGHT (0-5%), COMPROMISED (< 0)
}

export interface CoursePredictionBasis {
  performanceRate: number; // e.g. 89.2%
  basisDescription: string;
  hasEvaluatedExams: boolean;
  projectedPendingMarks: number;
  pendingAssessmentsCount: number;
}

export interface CourseCalculationResult {
  course: CourseEntity;
  components: ComponentEntity[];
  cutoffs: GradeCutoffEntity[];
  margin: LossMarginCalculation;
  projectedMarks: number;
  predictedGrade: GradeCutoffEntity;
  bestPossibleGrade: GradeCutoffEntity;
  predictionBasis: CoursePredictionBasis;
}

export interface SemesterCalculationResult {
  totalCredits: number;
  semesterGpa: number; // SGPA
  cumulativeCgpa: number; // CGPA combining past + current
  targetCgpa: number;
  coursesWithCalculations: CourseCalculationResult[];
  safeCount: number;
  tightCount: number;
  compromisedCount: number;
}

export type DifficultyPreset =
  | 'MUCH_TOUGHER'   // -6.0% (Lower cutoffs)
  | 'MODERATE_TOUGH' // -3.0% (Lower cutoffs)
  | 'NORMAL'         // 0.0% (Exact previous year)
  | 'MODERATE_EASY'  // +3.0% (Higher cutoffs)
  | 'MUCH_EASIER';   // +6.0% (Higher cutoffs)

export interface CzpaBackupData {
  version: string;
  exportedAt: string;
  courses: CourseEntity[];
  components: ComponentEntity[];
  cutoffs: Record<string, GradeCutoffEntity[]>;
  difficultyDeltas: Record<string, number>;
  preferences: UserPreferences;
}
