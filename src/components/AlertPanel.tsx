import { AlertLists } from '@/types/patient';

interface AlertPanelProps {
  alertLists: AlertLists;
}

export default function AlertPanel({ alertLists }: AlertPanelProps) {
  const { highRiskPatients, feverPatients, dataQualityIssues } = alertLists;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* High Risk Patients */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="ml-2 text-sm font-medium text-red-800">
            High-Risk Patients ({highRiskPatients.length})
          </h3>
        </div>
        <p className="text-sm text-red-700 mb-3">
          Patients with total risk score ≥ 4
        </p>
        {highRiskPatients.length > 0 ? (
          <div className="space-y-1">
            {highRiskPatients.map((patientId) => (
              <div key={patientId} className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded">
                {patientId}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-red-600">No high-risk patients found</p>
        )}
      </div>

      {/* Fever Patients */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="ml-2 text-sm font-medium text-orange-800">
            Fever Patients ({feverPatients.length})
          </h3>
        </div>
        <p className="text-sm text-orange-700 mb-3">
          Patients with temperature ≥ 99.6°F
        </p>
        {feverPatients.length > 0 ? (
          <div className="space-y-1">
            {feverPatients.map((patientId) => (
              <div key={patientId} className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded">
                {patientId}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-orange-600">No fever patients found</p>
        )}
      </div>

      {/* Data Quality Issues */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="ml-2 text-sm font-medium text-yellow-800">
            Data Quality Issues ({dataQualityIssues.length})
          </h3>
        </div>
        <p className="text-sm text-yellow-700 mb-3">
          Patients with invalid/missing data
        </p>
        {dataQualityIssues.length > 0 ? (
          <div className="space-y-1">
            {dataQualityIssues.map((patientId) => (
              <div key={patientId} className="text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
                {patientId}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-yellow-600">No data quality issues found</p>
        )}
      </div>
    </div>
  );
} 