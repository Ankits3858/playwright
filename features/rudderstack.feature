Feature: RudderStack Login and API Testing
  As a test user
  I want to login to RudderStack and test API functionality
  So that I can verify the system works correctly

  Scenario: Login to RudderStack and test API endpoints
    Given I am on the RudderStack login page
    When I login with valid credentials
    And I navigate to the dashboard
    And I close any popup or modal elements
    And I navigate to the Connections section
    And I wait for the page to load
    Then I should see the data plane value
    And I should see the key value
    When I send an API request with the key and data plane values
    Then I should receive a successful API response
    When I click on the testWebhook link
    And I click on the Events tab
    Then I should see the delivered and failed statuses
