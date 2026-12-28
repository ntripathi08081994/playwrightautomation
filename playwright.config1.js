// @ts-check
// import { defineConfig, devices } from '@playwright/test';

const { devices } = require('@playwright/test');
const { use } = require('./playwright.config');
/**
 * @see https://playwright.dev/docs/test-configuration
 */
//all configuration are hold by a constant config and we are exporting below with module method


const config = {
  testDir: './tests',
  //retries is used to rerun the failed test cases and we can use it for debugging
  // retries: 1,
  //workers is used to run the test cases in parallel and we can use it for debugging
  // playwright will run 5 workers in parallel by default but we can change it.
  workers: 3,
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {

    timeout: 5000
  },

  reporter: 'html',

  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        //screenShot:'only-on-failure',//on,off,only-on-failure
        //trace:'retain-on-failure',//off,on,for failures
        // channel: 'msedge',
        trace: 'on',
        //devices is used for mobile testing and we can use any device from the list of devices 
        // provided by playwright
        ...devices['iPhone 11'],

      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        //screenShot:'only-on-failure',//on,off,only-on-failure
        //trace:'retain-on-failure',//off,on,for failures
        // channel: 'msedge',
        //traces are used to record the test execution logs and we can use it for debugging
        trace: 'on',
        //some websites have https issues so to ignore that we can use below property
        ignoreHTTPSErrors: true,
        //permissions is used to give permission to the browser for geolocation, camera, microphone etc
        permissions: ['geolocation'],
        //devices is used for mobile testing and we can use any device from the list of 
        // devices(android/iphone) provided by playwright
        // provided by playwright
        //...devices['Pixel 5'],
        //viewport is for adjustbrowser size
        //viewport:{width:720,height:720},
        //video is used to record the video of the test execution and we can use it for debugging
        video: 'retain-on-failure',



      }
    }



  ]
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  //  npx playwright test --grep @Web --reporter=line,allure-playwright  is used to run te test case and generate the allure report and we can use it for debugging
  //npx allure generate ./allure-results --clean -o ./allure-report is used to generate the allure report and we can use it for debugging once the execution is completed
  //npx allure open ./allure-report is used to open the allure report 
  //rm -rf ./allure-results to clean old results
  //trace.playwright.dev is used to record the test execution logs comes in failure playwrght reports and we can use it for debugging
  // use command : npx playwright test ClientAppPO.spec.js --config playwright.config1.js to run the test with different config file 
  // to run the test with different browser specifcconfig 
  // use command : npx playwright test ClientAppPO.spec.js --config playwright.config1.js --project=safari
  // We can configure different scripts to to execute different tests on the basis of tagging,config file, browser specific from package.json file in the project.


};

module.exports = config;