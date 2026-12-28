// @ts-check
// import { defineConfig, devices } from '@playwright/test';

const{devices} = require('@playwright/test');
/**
 * @see https://playwright.dev/docs/test-configuration
 */
//all configuration are hold by a constant config and we are exporting below with module method


const config = {
  testDir: './tests',
  retries: 2,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {


    browserName:'chromium',
    headless:true,
    screenshot:'on',
    //screenShot:'only-on-failure',//on,off,only-on-failure
    //trace:'retain-on-failure',//off,on,for failures
    // channel: 'msedge',
    trace:'on',
    
  },


};

module.exports = config;