'use client';

import { useState, useMemo } from 'react';
import { Patient, RiskScore } from '@/types/patient';

interface PatientTableProps {
  patients: Patient[];
  riskScores: RiskScore[];
  isLoading: boolean;
}

type SortField = 'name' | 'age' | 'blood_pressure' | 'temperature' | 'totalScore' | 'bloodPressureScore' | 'temperatureScore' | 'ageScore';
type SortDirection = 'asc' | 'desc';

export default function PatientTable({ patients, riskScores, isLoading }: PatientTableProps) {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Create a map of risk scores for quick lookup
  const riskScoreMap = useMemo(() => {
    const map = new Map<string, RiskScore>();
    riskScores.forEach(score => map.set(score.patient_id, score));
    return map;
  }, [riskScores]);

  // Sort patients based on current sort field and direction
  const sortedPatients = useMemo(() => {
    return [...patients].sort((a, b) => {
      const aScore = riskScoreMap.get(a.patient_id);
      const bScore = riskScoreMap.get(b.patient_id);

      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'age':
          aValue = typeof a.age === 'number' ? a.age : parseInt(String(a.age)) || 0;
          bValue = typeof b.age === 'number' ? b.age : parseInt(String(b.age)) || 0;
          break;
        case 'blood_pressure':
          aValue = a.blood_pressure;
          bValue = b.blood_pressure;
          break;
        case 'temperature':
          aValue = typeof a.temperature === 'number' ? a.temperature : parseFloat(String(a.temperature)) || 0;
          bValue = typeof b.temperature === 'number' ? b.temperature : parseFloat(String(b.temperature)) || 0;
          break;
        case 'totalScore':
          aValue = aScore?.totalScore || 0;
          bValue = bScore?.totalScore || 0;
          break;
        case 'bloodPressureScore':
          aValue = aScore?.bloodPressureScore || 0;
          bValue = bScore?.bloodPressureScore || 0;
          break;
        case 'temperatureScore':
          aValue = aScore?.temperatureScore || 0;
          bValue = bScore?.temperatureScore || 0;
          break;
        case 'ageScore':
          aValue = aScore?.ageScore || 0;
          bValue = bScore?.ageScore || 0;
          break;
        default:
          aValue = a.name;
          bValue = b.name;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [patients, riskScoreMap, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 4) return 'bg-red-100 text-red-800';
    if (score >= 2) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const getDataQualityColor = (hasIssues: boolean) => {
    return hasIssues ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800';
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('name')}>
              Patient Name
              {sortField === 'name' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('age')}>
              Age
              {sortField === 'age' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('blood_pressure')}>
              Blood Pressure
              {sortField === 'blood_pressure' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('temperature')}>
              Temperature
              {sortField === 'temperature' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('totalScore')}>
              Total Risk
              {sortField === 'totalScore' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('bloodPressureScore')}>
              BP Risk
              {sortField === 'bloodPressureScore' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('temperatureScore')}>
              Temp Risk
              {sortField === 'temperatureScore' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('ageScore')}>
              Age Risk
              {sortField === 'ageScore' && (
                <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Data Quality
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {isLoading ? (
            <tr>
              <td colSpan={9} className="px-6 py-4 text-center text-gray-500">
                Analyzing patient data...
              </td>
            </tr>
          ) : (
            sortedPatients.map((patient) => {
              const riskScore = riskScoreMap.get(patient.patient_id);
              
              return (
                <tr key={patient.patient_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.name}
                    <div className="text-xs text-gray-500">{patient.patient_id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.blood_pressure}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.temperature}°F
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {riskScore ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(riskScore.totalScore)}`}>
                        {riskScore.totalScore}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {riskScore ? (
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(riskScore.bloodPressureScore)}`}>
                          {riskScore.bloodPressureScore}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">{riskScore.bloodPressureRisk}</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {riskScore ? (
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(riskScore.temperatureScore)}`}>
                          {riskScore.temperatureScore}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">{riskScore.temperatureRisk}</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {riskScore ? (
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(riskScore.ageScore)}`}>
                          {riskScore.ageScore}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">{riskScore.ageRisk}</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {riskScore ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getDataQualityColor(riskScore.hasDataQualityIssues)}`}>
                        {riskScore.hasDataQualityIssues ? 'Issues' : 'Good'}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
} 