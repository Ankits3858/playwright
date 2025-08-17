import { APIRequestContext } from '@playwright/test';

export interface APIResponse {
  status: number;
  ok: boolean;
  headers: { [key: string]: string };
  body: any;
}

export class APIService {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /**
   * Send POST request with authentication - exactly as in original test
   */
  async sendAuthenticatedPost(
    url: string,
    data: any,
    authKey: string,
    headers: { [key: string]: string } = {}
  ): Promise<APIResponse> {
    // Step 13: Send the POST request - exactly as in original test
    console.log(`Sending the POST request to ${url}...`);
    
    const defaultHeaders = {
      'Authorization': `Basic ${authKey}`, // Using the key value for Basic Authorization
      'Content-Type': 'application/json',
      ...headers
    };

    try {
      const response = await this.request.post(url, {
        data,
        headers: defaultHeaders
      });

      const responseData = await this.parseResponse(response);
      
      // Step 14: Handle the API response - exactly as in original test
      console.log('Checking response content type...');
      const contentType = response.headers()['content-type'];
      
      if (contentType && contentType.includes('application/json')) {
        try {
          console.log('Parsing JSON response...');
          const responseBody = await response.text();
          const jsonResponse = JSON.parse(responseBody);  // Parse the response body as JSON
          
          // Log the response body
          console.log('API Response:', jsonResponse);
        } catch (error) {
          console.error('Error parsing JSON:', error);
        }
      } else {
        // Handle non-JSON responses (e.g., plain text)
        const responseBodyText = await response.text();
        console.log('Non-JSON Response:', responseBodyText);
      }

      return responseData;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  /**
   * Send GET request with authentication
   */
  async sendAuthenticatedGet(
    url: string,
    authKey: string,
    headers: { [key: string]: string } = {}
  ): Promise<APIResponse> {
    console.log(`Sending GET request to ${url}...`);
    
    const defaultHeaders = {
      'Authorization': `Basic ${authKey}`,
      ...headers
    };

    try {
      const response = await this.request.get(url, {
        headers: defaultHeaders
      });

      const responseData = await this.parseResponse(response);
      
      console.log('API Response received:', {
        status: response.status(),
        ok: response.ok(),
        contentType: response.headers()['content-type']
      });

      return responseData;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  /**
   * Parse API response
   */
  private async parseResponse(response: any): Promise<APIResponse> {
    const contentType = response.headers()['content-type'];
    let body: any;

    if (contentType && contentType.includes('application/json')) {
      try {
        const responseText = await response.text();
        body = JSON.parse(responseText);
      } catch (error) {
        console.error('Error parsing JSON response:', error);
        body = await response.text();
      }
    } else {
      body = await response.text();
    }

    return {
      status: response.status(),
      ok: response.ok(),
      headers: response.headers(),
      body
    };
  }

  /**
   * Validate API response
   */
  validateResponse(response: APIResponse, expectedStatus: number = 200): boolean {
    const isValid = response.status === expectedStatus && response.ok;
    
    if (isValid) {
      console.log(`API response validation passed: Status ${response.status}`);
    } else {
      console.log(`API response validation failed: Expected ${expectedStatus}, got ${response.status}, ok: ${response.ok}`);
    }
    
    return isValid;
  }

  /**
   * Check if response is JSON
   */
  isJSONResponse(response: APIResponse): boolean {
    const contentType = response.headers['content-type'];
    return contentType ? contentType.includes('application/json') : false;
  }

  /**
   * Get response body as JSON
   */
  getResponseBodyAsJSON(response: APIResponse): any {
    if (this.isJSONResponse(response)) {
      return response.body;
    }
    throw new Error('Response is not JSON format');
  }

  /**
   * Log API response details
   */
  logResponseDetails(response: APIResponse): void {
    console.log('API Response Details:', {
      status: response.status,
      ok: response.ok,
      contentType: response.headers['content-type'],
      bodyType: typeof response.body,
      bodyLength: response.body ? (typeof response.body === 'string' ? response.body.length : 'object') : 'null'
    });
  }
}
