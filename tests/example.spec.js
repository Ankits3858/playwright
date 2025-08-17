const { test, expect } = require('@playwright/test');

test('Send API request and print the response', async ({ request }) => {
  // Define the API URL
  const apiUrl = 'https://futebrvakgetjn.dataplane.rudderstack.com';

  // Define the headers
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Basic 31KSxq6k812rPNBkgBqVc0SNOyG'  // Basic Authorization header
  };

  // Define the payload (use the appropriate payload for your request)
  const payload = {}; // Empty payload, modify as needed

  // Send the POST request and capture the response
  const response = await request.post(apiUrl, {
    data: payload,
    headers: headers,
  });

  // Print the response status
  console.log('Response Status:', response.status());

  // Check if the response is JSON before parsing
  const contentType = response.headers()['content-type'];
  
  if (contentType && contentType.includes('application/json')) {
    try {
      const responseBody = await response.json();  // Parse as JSON
      console.log('Response Body:', responseBody);
    } catch (error) {
      console.error('Error parsing JSON:', error);
    }
  } else {
    // If response is not JSON, print the response text
    const responseBodyText = await response.text();
    console.log('Response Body (non-JSON):', responseBodyText);
  }
});
