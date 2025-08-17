#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Available environments
const ENVIRONMENTS = ['dev', 'qa', 'production'];

function updateEnvironment(env) {
  if (!ENVIRONMENTS.includes(env)) {
    console.error(`Invalid environment: ${env}`);
    console.log(`Available environments: ${ENVIRONMENTS.join(', ')}`);
    process.exit(1);
  }

  const envConfigPath = path.join(process.cwd(), 'env.config');
  let envContent = fs.readFileSync(envConfigPath, 'utf8');

  // Update NODE_ENV
  envContent = envContent.replace(/NODE_ENV=.*/, `NODE_ENV=${env}`);

  // Write back to file
  fs.writeFileSync(envConfigPath, envContent);

  console.log(`Environment updated to: ${env}`);
}

function runTests() {
  try {
    console.log('Running Cucumber tests...');
    execSync('npm test', { stdio: 'inherit' });
  } catch (error) {
    console.error('Test execution failed:', error.message);
    process.exit(1);
  }
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: node scripts/run-tests.js <environment>');
    console.log('Available environments:', ENVIRONMENTS.join(', '));
    console.log('Example: node scripts/run-tests.js qa');
    process.exit(1);
  }

  const environment = args[0].toLowerCase();
  
  console.log(`Setting up environment: ${environment}`);
  updateEnvironment(environment);
  
  console.log('Starting test execution...');
  runTests();
}

if (require.main === module) {
  main();
}
