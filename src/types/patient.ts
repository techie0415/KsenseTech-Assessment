export interface Patient {
  patient_id: string;
  name: string;
  age: number | string;
  gender: string;
  blood_pressure: string;
  temperature: number | string;
  visit_date: string;
  diagnosis: string;
  medications: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface Metadata {
  timestamp: string;
  version: string;
  requestId: string;
}

export interface ApiResponse {
  data: Patient[];
  pagination: Pagination;
  metadata: Metadata;
}

export interface RiskScore {
  patient_id: string;
  name: string;
  bloodPressureScore: number;
  temperatureScore: number;
  ageScore: number;
  totalScore: number;
  bloodPressureRisk: string;
  temperatureRisk: string;
  ageRisk: string;
  hasDataQualityIssues: boolean;
}

export interface AlertLists {
  highRiskPatients: string[];
  feverPatients: string[];
  dataQualityIssues: string[];
} 