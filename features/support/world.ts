import { World, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, APIRequestContext } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { ConnectionsPage } from '../../pages/ConnectionsPage';
import { APIService } from '../../services/APIService';
import { EnvironmentManager } from '../../config/environment';

export class CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  request?: APIRequestContext;
  
  // Page Objects
  loginPage?: LoginPage;
  dashboardPage?: DashboardPage;
  connectionsPage?: ConnectionsPage;
  
  // Services
  apiService?: APIService;
  
  // Environment
  environmentManager?: EnvironmentManager;
  
  // Test Data
  dataPlaneValue?: string;
  keyValue?: string;
  apiResponse?: any;
}

setWorldConstructor(CustomWorld);
