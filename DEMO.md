# Demo Guide

## API Configuration
The application uses a static API key for demonstration purposes.

## How to Test the Application

### 1. Start the Application
```bash
npm run dev
```

### 2. Access the Dashboard
Open your browser and navigate to `http://localhost:3000`

### 3. Fetch Patient Data
- Click "Fetch Patients" to load patient data from the API

### 4. Analyze Risk Scores
- Once patients are loaded, click "Analyze Risk Scores"
- View the generated alerts and risk assessments

### 5. Explore Features
- **Sort the table**: Click any column header to sort by that field
- **View alerts**: Check the alert panels for high-risk patients, fever patients, and data quality issues
- **Examine risk scores**: Each patient shows individual risk scores for blood pressure, temperature, and age

## Expected Behavior

### API Simulation
The API simulates real-world conditions:
- **Rate limiting**: May return 429 errors (handled automatically)
- **Intermittent failures**: ~8% chance of 500/503 errors (with retry logic)
- **Pagination**: Returns 5 patients per page (~50 patients total)
- **Inconsistent data**: Some patients may have missing or malformed data

### Risk Scoring Examples
- **High-risk patient**: Total score ≥ 4 (e.g., Stage 2 BP + High Fever + Over 65)
- **Fever patient**: Temperature ≥ 99.6°F
- **Data quality issues**: Invalid/missing blood pressure, temperature, or age data

### Visual Indicators
- **Green badges**: Low risk scores (0-1)
- **Yellow badges**: Medium risk scores (2-3)
- **Red badges**: High risk scores (4+)
- **Data quality**: Green for good data, red for issues

## Troubleshooting

### Common Issues
1. **API errors**: The application will automatically retry failed requests
2. **Slow loading**: Patient data is fetched page by page with delays to respect rate limits
3. **No data**: Check that the API key is correct and the API is accessible

### Browser Console
Check the browser console for detailed logging of:
- API requests and responses
- Risk calculation results
- Error messages and retry attempts

## Performance Notes
- Initial data fetch may take 10-15 seconds due to pagination and rate limiting
- Risk analysis is performed client-side and is nearly instantaneous
- The application handles network interruptions gracefully 