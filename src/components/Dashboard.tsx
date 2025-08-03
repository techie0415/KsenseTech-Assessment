'use client';

import { useState } from 'react';
import { Patient, RiskScore, AlertLists } from '@/types/patient';
import { RiskScoringEngine } from '@/utils/riskScoring';
import ApiService from '@/services/api';
import PatientTable from './PatientTable';
import AlertPanel from './AlertPanel';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

// AI_FLAG: Main dashboard component with comprehensive state management and error handling
// COMPLEX_LOGIC: Real-time risk scoring and alert generation with user feedback

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [riskScores, setRiskScores] = useState<RiskScore[]>([]);
  const [alertLists, setAlertLists] = useState<AlertLists>({
    highRiskPatients: [],
    feverPatients: [],
    dataQualityIssues: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  /**
   * Fetch patient data from API
   */
  const fetchPatients = async () => {
    const apiKey = 'ak_f7c5d91ce8938154103347a37e802707b1a83cd36f35d27c';

    setLoading(true);
    setError(null);
    setIsAnalyzing(false);

    try {
      const apiService = new ApiService(apiKey);
      const fetchedPatients = await apiService.fetchAllPatients();
      
      setPatients(fetchedPatients);
      console.log(`Successfully loaded ${fetchedPatients.length} patients`);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch patients';
      setError(errorMessage);
      console.error('Error fetching patients:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Analyze patient data and calculate risk scores
   */
  const analyzePatients = () => {
    if (patients.length === 0) {
      setError('No patient data available for analysis');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      // Calculate risk scores for all patients
      const scores = patients.map(patient => 
        RiskScoringEngine.calculatePatientRisk(patient)
      );
      setRiskScores(scores);

      // Generate alert lists
      const alerts = RiskScoringEngine.generateAlertLists(patients);
      setAlertLists(alerts);

      console.log('Analysis completed:', {
        totalPatients: patients.length,
        highRiskCount: alerts.highRiskPatients.length,
        feverCount: alerts.feverPatients.length,
        dataQualityIssuesCount: alerts.dataQualityIssues.length
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze patients';
      setError(errorMessage);
      console.error('Error analyzing patients:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Reset all data
   */
  const resetData = () => {
    setPatients([]);
    setRiskScores([]);
    setAlertLists({
      highRiskPatients: [],
      feverPatients: [],
      dataQualityIssues: []
    });
    setError(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Patient Risk Scoring System
          </h1>
          <p className="text-gray-600">
            Analyze patient data and identify high-risk individuals
          </p>
        </div>

        {/* Fetch Patients Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Patient Data
              </h2>
              <p className="text-sm text-gray-600">
                Fetch patient data from the API to begin analysis
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={fetchPatients}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Fetching...' : 'Fetch Patients'}
              </button>
              <button
                onClick={resetData}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <LoadingSpinner />
            <p className="mt-2 text-gray-600">Fetching patient data...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <ErrorMessage message={error} onRetry={fetchPatients} />
        )}

        {/* Analysis Section */}
        {patients.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Patient Analysis
              </h2>
              <div className="text-sm text-gray-500">
                {patients.length} patients loaded
              </div>
            </div>
            
            <button
              onClick={analyzePatients}
              disabled={isAnalyzing}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Risk Scores'}
            </button>
          </div>
        )}

        {/* Alert Lists */}
        {riskScores.length > 0 && (
          <AlertPanel alertLists={alertLists} />
        )}

        {/* Patient Table */}
        {patients.length > 0 && (
          <div className="bg-white rounded-lg shadow">
            <PatientTable 
              patients={patients} 
              riskScores={riskScores}
              isLoading={isAnalyzing}
            />
          </div>
        )}
      </div>
    </div>
  );
} 