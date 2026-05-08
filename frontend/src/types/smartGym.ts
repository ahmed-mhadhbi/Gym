export type CrowdStatus = "LOW" | "MEDIUM" | "BUSY" | "VERY_BUSY";

export interface CrowdHour {
  hour: number;
  label: string;
  plannedCount: number;
  historicalAverage: number;
  estimatedPeople: number;
  status: CrowdStatus;
  isGoodTime: boolean;
}

export interface CrowdNow {
  peopleInside: number;
  status: CrowdStatus;
  averageWorkoutMinutes: number;
  generatedAt: string;
}

export interface CrowdToday {
  bestTime: CrowdHour | null;
  worstTime: CrowdHour | null;
  hourlyForecast: CrowdHour[];
}

export interface CrowdWeek {
  hours: number[];
  days: { date: string; label: string; hours: CrowdHour[] }[];
}

export interface PlannedVisit {
  id: string;
  plannedStartTime: string;
  plannedEndTime?: string;
  status: "PLANNED" | "COMPLETED" | "MISSED" | "CANCELLED";
  insight: {
    plannedCount: number;
    estimatedPeople: number;
    status: CrowdStatus;
    isGoodTime: boolean;
  };
}

export interface PlannedVisitsResponse {
  items: PlannedVisit[];
  tomorrowPlan: PlannedVisit | null;
}
