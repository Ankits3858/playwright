import * as fs from 'fs';
import * as path from 'path';

export interface EnvironmentConfig {
  baseUrl: string;
  loginEmail: string;
  loginPassword: string;
  browserHeadless: boolean;
  viewportWidth: number;
  viewportHeight: number;
  timeout: number;
}

export class EnvironmentManager {
  private static instance: EnvironmentManager;
  private config: EnvironmentConfig;

  private constructor() {
    this.config = this.loadEnvironmentConfig();
  }

  public static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  private loadEnvironmentConfig(): EnvironmentConfig {
    // Read the env.config file
    const envPath = path.join(process.cwd(), 'env.config');
    const envContent = fs.readFileSync(envPath, 'utf8');
    
    // Parse the env file content
    const envVars: { [key: string]: string } = {};
    envContent.split('\n').forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine && !trimmedLine.startsWith('#')) {
        const [key, ...valueParts] = trimmedLine.split('=');
        if (key && valueParts.length > 0) {
          envVars[key.trim()] = valueParts.join('=').trim();
        }
      }
    });

    // Determine current environment
    const currentEnv = envVars.NODE_ENV || 'production';
    console.log(`Loading configuration for environment: ${currentEnv}`);

    // Map environment names to config keys
    const envKeyMap: { [key: string]: string } = {
      'production': 'PROD',
      'dev': 'DEV',
      'qa': 'QA'
    };

    const envKey = envKeyMap[currentEnv] || 'PROD';
    console.log(`Using environment key: ${envKey}`);

    // Load environment-specific configuration
    const config: EnvironmentConfig = {
      baseUrl: this.getEnvValue(envVars, `${envKey}_BASE_URL`),
      loginEmail: this.getEnvValue(envVars, `${envKey}_LOGIN_EMAIL`),
      loginPassword: this.getEnvValue(envVars, `${envKey}_LOGIN_PASSWORD`),
      browserHeadless: envVars.BROWSER_HEADLESS === 'true',
      viewportWidth: parseInt(envVars.BROWSER_VIEWPORT_WIDTH || '1366'),
      viewportHeight: parseInt(envVars.BROWSER_VIEWPORT_HEIGHT || '768'),
      timeout: parseInt(envVars.TIMEOUT || '120000')
    };

    console.log(`Configuration loaded:`, {
      baseUrl: config.baseUrl,
      loginEmail: config.loginEmail,
      browserHeadless: config.browserHeadless,
      viewport: `${config.viewportWidth}x${config.viewportHeight}`,
      timeout: config.timeout
    });

    return config;
  }

  private getEnvValue(envVars: { [key: string]: string }, key: string): string {
    const value = envVars[key];
    if (!value) {
      throw new Error(`Environment variable ${key} is not defined`);
    }
    return value;
  }

  public getConfig(): EnvironmentConfig {
    return this.config;
  }

  public getBaseUrl(): string {
    return this.config.baseUrl;
  }

  public getLoginCredentials(): { email: string; password: string } {
    return {
      email: this.config.loginEmail,
      password: this.config.loginPassword
    };
  }

  public getBrowserConfig(): { headless: boolean; viewport: { width: number; height: number } } {
    return {
      headless: this.config.browserHeadless,
      viewport: {
        width: this.config.viewportWidth,
        height: this.config.viewportHeight
      }
    };
  }

  public getTimeout(): number {
    return this.config.timeout;
  }
}
