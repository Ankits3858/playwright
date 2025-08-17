# GitHub Actions Workflow - Daily RudderStack Tests

## Overview
This workflow runs the RudderStack Cucumber.js tests daily to ensure the application is working correctly.

## Current Status: DISABLED
The workflow is currently disabled and will not run automatically.

## How to Enable the Workflow

### Step 1: Edit the Workflow File
Open `.github/workflows/daily-tests.yml` and make the following changes:

**Remove this section:**
```yaml
# Currently disabled - no triggers defined
on: {}
```

**Uncomment this section:**
```yaml
on:
  schedule:
    # Runs daily at 2:00 AM UTC
    - cron: '0 2 * * *'
  workflow_dispatch: # Allows manual trigger from GitHub UI
```

### Step 2: Set Up GitHub Secrets
Go to your repository settings → Secrets and variables → Actions, and add:

- `PRODUCTION_LOGIN_EMAIL`: `vakonef776@futebr.com`
- `PRODUCTION_LOGIN_PASSWORD`: `Tester07!!!!`

### Step 3: Commit and Push
```bash
git add .github/workflows/daily-tests.yml
git commit -m "Enable daily test workflow"
git push origin main
```

## Workflow Features

- **Daily Schedule**: Runs at 2:00 AM UTC every day
- **Manual Trigger**: Can be run manually from GitHub Actions tab
- **Multi-Node Testing**: Tests on Node.js 18.x and 20.x
- **Artifact Upload**: Saves test results, screenshots, and reports
- **Production Environment**: Tests against the live RudderStack application

## Cron Schedule
- `0 2 * * *` = Daily at 2:00 AM UTC
- Modify the cron expression to change the schedule

## Manual Execution
You can manually run the workflow from:
1. Go to Actions tab in your repository
2. Click on "Daily RudderStack Tests"
3. Click "Run workflow" button
4. Select branch and click "Run workflow"

## Security Notes
- Credentials are stored as GitHub Secrets
- Never commit actual passwords to the repository
- The workflow runs in a secure, isolated environment
