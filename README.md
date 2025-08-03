# Patient Risk Scoring System

A comprehensive Next.js application that analyzes patient data and calculates risk scores based on blood pressure, temperature, and age. The system identifies high-risk patients, fever patients, and data quality issues.

## Features

### 🔍 Risk Scoring Algorithm
- **Blood Pressure Risk**: Analyzes systolic/diastolic readings with 4 risk stages
- **Temperature Risk**: Identifies normal, low fever, and high fever ranges
- **Age Risk**: Categorizes patients by age groups (under 40, 40-65, over 65)
- **Total Risk Score**: Sum of all individual risk scores

### 🚨 Alert System
- **High-Risk Patients**: Identifies patients with total risk score ≥ 4
- **Fever Patients**: Finds patients with temperature ≥ 99.6°F
- **Data Quality Issues**: Detects invalid/missing data across all fields

### 🛡️ Robust API Integration
- **Retry Logic**: Handles intermittent failures (~8% 500/503 errors)
- **Rate Limiting**: Manages 429 errors with exponential backoff
- **Pagination**: Fetches all patients across multiple pages
- **Error Handling**: Comprehensive error management and user feedback

### 📊 Interactive Dashboard
- **Sortable Patient Table**: Click headers to sort by any field
- **Real-time Analysis**: Instant risk calculation and alert generation
- **Visual Indicators**: Color-coded risk levels and data quality status
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd patient-risk-scorer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Usage

1. **Fetch Patients**: Click "Fetch Patients" to load patient data from the API
2. **Analyze Risk**: Click "Analyze Risk Scores" to calculate risk assessments
3. **Review Results**: View alerts and detailed patient information in the table

## API Configuration

The application connects to the assessment API at `https://assessment.ksensetech.com/api` with the following features:

- **Base URL**: `https://assessment.ksensetech.com/api`
- **Endpoint**: `GET /api/patients`
- **Headers**: `x-api-key` (required)
- **Pagination**: 5 patients per page by default, max 20 per request
- **Rate Limiting**: Built-in retry logic with exponential backoff

## Risk Scoring Details

### Blood Pressure Risk (0-4 points)
- **Normal** (Systolic <120 AND Diastolic <80): 1 point
- **Elevated** (Systolic 120-129 AND Diastolic <80): 2 points
- **Stage 1** (Systolic 130-139 OR Diastolic 80-89): 3 points
- **Stage 2** (Systolic ≥140 OR Diastolic ≥90): 4 points
- **Invalid/Missing**: 0 points

### Temperature Risk (0-2 points)
- **Normal** (≤99.5°F): 0 points
- **Low Fever** (99.6-100.9°F): 1 point
- **High Fever** (≥101.0°F): 2 points
- **Invalid/Missing**: 0 points

### Age Risk (0-2 points)
- **Under 40** (<40 years): 1 point
- **40-65** (40-65 years, inclusive): 1 point
- **Over 65** (>65 years): 2 points
- **Invalid/Missing**: 0 points

## Technical Architecture

### Core Components
- **RiskScoringEngine**: Central risk calculation logic
- **ApiService**: Robust API integration with retry logic
- **Dashboard**: Main application interface
- **PatientTable**: Interactive data display with sorting
- **AlertPanel**: Real-time alert visualization

### Error Handling
- **Network Failures**: Automatic retry with exponential backoff
- **Rate Limiting**: Intelligent delay between requests
- **Data Validation**: Comprehensive input validation and sanitization
- **User Feedback**: Clear error messages and loading states

### Performance Features
- **Memoization**: Optimized sorting and filtering
- **Lazy Loading**: Efficient data fetching with pagination
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Development

### Project Structure
```
src/
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── PatientTable.tsx # Patient data table
│   ├── AlertPanel.tsx  # Alert visualization
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── services/           # API and business logic
│   └── api.ts         # API service with retry logic
├── types/              # TypeScript interfaces
│   └── patient.ts     # Patient and API types
└── utils/              # Utility functions
    └── riskScoring.ts  # Risk calculation engine
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Follow the existing code style and patterns
2. Add comprehensive error handling for new features
3. Include TypeScript types for all new components
4. Test with various data scenarios including edge cases

## License

This project is built for educational and assessment purposes.
