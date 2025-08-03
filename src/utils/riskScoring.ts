import { Patient, RiskScore, AlertLists } from '@/types/patient';

// AI_FLAG: Risk scoring logic with comprehensive validation and error handling
// COMPLEX_LOGIC: Blood pressure parsing and validation with fallback handling

export class RiskScoringEngine {
  /**
   * Calculate blood pressure risk score
   * Note: If systolic and diastolic readings fall into different risk categories, 
   * use the higher risk stage for scoring
   */
  static calculateBloodPressureRisk(bloodPressure: string): { score: number; risk: string } {
    if (!bloodPressure || typeof bloodPressure !== 'string') {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Handle various formats and edge cases
    const bp = bloodPressure.trim();
    if (bp === '' || bp === 'null' || bp === 'undefined' || bp === 'N/A' || bp === 'INVALID') {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Parse blood pressure (format: "systolic/diastolic")
    const parts = bp.split('/');
    if (parts.length !== 2) {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    const systolic = parseInt(parts[0].trim());
    const diastolic = parseInt(parts[1].trim());

    // Validate numeric values
    if (isNaN(systolic) || isNaN(diastolic) || systolic <= 0 || diastolic <= 0) {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Determine risk category based on highest risk
    let risk = 'Normal';
    let score = 1;

    // Stage 2 (highest risk)
    if (systolic >= 140 || diastolic >= 90) {
      risk = 'Stage 2';
      score = 4;
    }
    // Stage 1
    else if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
      risk = 'Stage 1';
      score = 3;
    }
    // Elevated
    else if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
      risk = 'Elevated';
      score = 2;
    }
    // Normal (systolic < 120 AND diastolic < 80)
    else if (systolic < 120 && diastolic < 80) {
      risk = 'Normal';
      score = 1;
    }

    return { score, risk };
  }

  /**
   * Calculate temperature risk score
   */
  static calculateTemperatureRisk(temperature: number | string): { score: number; risk: string } {
    if (temperature === null || temperature === undefined || temperature === '') {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Handle string values
    if (typeof temperature === 'string') {
      const temp = temperature.trim();
      if (temp === '' || temp === 'null' || temp === 'undefined' || temp === 'N/A' || 
          temp === 'INVALID' || temp === 'TEMP_ERROR' || temp === 'invalid') {
        return { score: 0, risk: 'Invalid/Missing Data' };
      }
      
      const numTemp = parseFloat(temp);
      if (isNaN(numTemp)) {
        return { score: 0, risk: 'Invalid/Missing Data' };
      }
      temperature = numTemp;
    }

    // Validate numeric temperature
    if (typeof temperature !== 'number' || temperature <= 0 || temperature > 120) {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Calculate risk based on temperature ranges
    if (temperature <= 99.5) {
      return { score: 0, risk: 'Normal' };
    } else if (temperature >= 99.6 && temperature <= 100.9) {
      return { score: 1, risk: 'Low Fever' };
    } else if (temperature >= 101.0) {
      return { score: 2, risk: 'High Fever' };
    }

    return { score: 0, risk: 'Normal' };
  }

  /**
   * Calculate age risk score
   */
  static calculateAgeRisk(age: number | string): { score: number; risk: string } {
    if (age === null || age === undefined || age === '') {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Handle string values
    if (typeof age === 'string') {
      const ageStr = age.trim();
      if (ageStr === '' || ageStr === 'null' || ageStr === 'undefined' || 
          ageStr === 'N/A' || ageStr === 'unknown' || ageStr === 'fifty-three') {
        return { score: 0, risk: 'Invalid/Missing Data' };
      }
      
      const numAge = parseInt(ageStr);
      if (isNaN(numAge)) {
        return { score: 0, risk: 'Invalid/Missing Data' };
      }
      age = numAge;
    }

    // Validate numeric age
    if (typeof age !== 'number' || age <= 0 || age > 150) {
      return { score: 0, risk: 'Invalid/Missing Data' };
    }

    // Calculate risk based on age ranges
    if (age < 40) {
      return { score: 1, risk: 'Under 40' };
    } else if (age >= 40 && age <= 65) {
      return { score: 1, risk: '40-65' };
    } else if (age > 65) {
      return { score: 2, risk: 'Over 65' };
    }

    return { score: 0, risk: 'Invalid/Missing Data' };
  }

  /**
   * Calculate total risk score for a patient
   */
  static calculatePatientRisk(patient: Patient): RiskScore {
    const bpRisk = this.calculateBloodPressureRisk(patient.blood_pressure);
    const tempRisk = this.calculateTemperatureRisk(patient.temperature);
    const ageRisk = this.calculateAgeRisk(patient.age);

    const totalScore = bpRisk.score + tempRisk.score + ageRisk.score;
    const hasDataQualityIssues = bpRisk.score === 0 || tempRisk.score === 0 || ageRisk.score === 0;

    return {
      patient_id: patient.patient_id,
      name: patient.name,
      bloodPressureScore: bpRisk.score,
      temperatureScore: tempRisk.score,
      ageScore: ageRisk.score,
      totalScore,
      bloodPressureRisk: bpRisk.risk,
      temperatureRisk: tempRisk.risk,
      ageRisk: ageRisk.risk,
      hasDataQualityIssues
    };
  }

  /**
   * Generate alert lists from patient data
   */
  static generateAlertLists(patients: Patient[]): AlertLists {
    const highRiskPatients: string[] = [];
    const feverPatients: string[] = [];
    const dataQualityIssues: string[] = [];

    patients.forEach(patient => {
      const riskScore = this.calculatePatientRisk(patient);
      
      // High-risk patients (total score >= 4)
      if (riskScore.totalScore >= 4) {
        highRiskPatients.push(patient.patient_id);
      }

      // Fever patients (temperature >= 99.6°F)
      const tempRisk = this.calculateTemperatureRisk(patient.temperature);
      if (tempRisk.risk === 'Low Fever' || tempRisk.risk === 'High Fever') {
        feverPatients.push(patient.patient_id);
      }

      // Data quality issues
      if (riskScore.hasDataQualityIssues) {
        dataQualityIssues.push(patient.patient_id);
      }
    });

    return {
      highRiskPatients,
      feverPatients,
      dataQualityIssues
    };
  }
} 