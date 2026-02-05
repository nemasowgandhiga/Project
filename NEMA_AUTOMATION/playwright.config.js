const { devices } = require("@playwright/test");
var date = new Date();
var ReportDate =
  date.getFullYear() +
  ("0" + (date.getMonth() + 1)).slice(-2) +
  ("0" + date.getDate()).slice(-2) +
  ("0" + date.getHours()).slice(-2) +
  ("0" + date.getMinutes()).slice(-2) +
  ("0" + date.getSeconds()).slice(-2);

const config = {
  testDir: "./test",
  testMatch: "**/*spec.js",
  timeout: 1000 * 60 * 3,
  fullyParallel: false,
  expect: {
    timeout: 30000,
    toMatchSnapshot: { threshold: 0.05 },
  },
  workers: 1,
  //retries: 1,

  reporter: [
    ["allure-playwright"],
    ["./main/web/commonFunctions/myReporter.js"],
    [
      "html",
      {
        outputFile: "./test-results/report.html",
        open: "never",
      },
    ],
  ],
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 720 },
        headless: false,
        ignoreHTTPSErrors: true,
        screenshot: "on",
        trace: "off",
        video: "on",
        launchOptions: {
          args: ["--start-fullscreen"],
          slowMo: 1000,
        },
        contextOptions: {
          recordVideo: {
            dir: "videos/",
          },
        },
      }
    },
  ],
};

module.exports = config;
