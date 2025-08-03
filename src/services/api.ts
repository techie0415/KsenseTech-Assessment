import { ApiResponse, Patient } from '@/types/patient';

// AI_FLAG: API service with robust error handling and retry logic for real-world conditions
// COMPLEX_LOGIC: Exponential backoff retry strategy with rate limiting awareness

const API_BASE_URL = 'https://assessment.ksensetech.com/api';
const MAX_RETRIES = 3;
const INITIAL_DELAY = 1000; // 1 second



class ApiService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Exponential backoff retry with jitter
   */
  private async delay(attempt: number): Promise<void> {
    const exponentialDelay = INITIAL_DELAY * Math.pow(2, attempt - 1);
    const jitter = Math.random() * 1000; // Add up to 1 second of jitter
    const totalDelay = exponentialDelay + jitter;
    
    await new Promise(resolve => setTimeout(resolve, totalDelay));
  }

  /**
   * Make API request with retry logic
   */
  private async makeRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const response = await fetch(url, {
          ...options,
          headers: {
            'x-api-key': this.apiKey,
            'Content-Type': 'application/json',
            ...options.headers,
          },
        });

        // Handle rate limiting (429)
        if (response.status === 429) {
          console.warn(`Rate limited on attempt ${attempt}. Retrying...`);
          await this.delay(attempt);
          continue;
        }

        // Handle server errors (500, 503) - these are expected ~8% of the time
        if (response.status === 500 || response.status === 503) {
          console.warn(`Server error ${response.status} on attempt ${attempt}. Retrying...`);
          await this.delay(attempt);
          continue;
        }

        // Handle other errors
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;

      } catch (error) {
        lastError = error as Error;
        console.warn(`Request failed on attempt ${attempt}:`, error);
        
        // Don't retry on client errors (4xx) except 429
        if (error instanceof Error && error.message.includes('HTTP 4')) {
          throw error;
        }

        // If this is the last attempt, throw the error
        if (attempt === MAX_RETRIES) {
          throw new Error(`Request failed after ${MAX_RETRIES} attempts. Last error: ${lastError?.message}`);
        }

        await this.delay(attempt);
      }
    }

    throw lastError || new Error('Request failed');
  }

  /**
   * Fetch patients with pagination
   */
  async fetchPatients(page: number = 1, limit: number = 20): Promise<ApiResponse> {
    const url = `${API_BASE_URL}/patients?page=${page}&limit=${limit}`;
    
    try {
      const response = await this.makeRequest<ApiResponse>(url);
      
      // Validate response structure
      if (!response.data || !Array.isArray(response.data)) {
        throw new Error('Invalid response format: missing or invalid data array');
      }

      if (!response.pagination) {
        throw new Error('Invalid response format: missing pagination');
      }

      return response;
    } catch (error) {
      console.error('Failed to fetch patients:', error);
      throw error;
    }
  }

  /**
   * Fetch all patients across all pages
   */
  async fetchAllPatients(): Promise<Patient[]> {
    const allPatients: Patient[] = [];
    let currentPage = 1;
    let hasNext = true;

    try {
      while (hasNext) {
        console.log(`Fetching page ${currentPage}...`);
        
        const response = await this.fetchPatients(currentPage, 20); // Use max limit
        
        allPatients.push(...response.data);
        
        hasNext = response.pagination.hasNext;
        currentPage++;
        
        // Add a small delay between requests to be respectful to the API
        if (hasNext) {
          await new Promise(resolve => setTimeout(resolve, 200));
        }
      }

      console.log(`Successfully fetched ${allPatients.length} patients across ${currentPage - 1} pages`);
      return allPatients;
      
    } catch (error) {
      console.error('Failed to fetch all patients:', error);
      throw error;
    }
  }
}

export default ApiService; 