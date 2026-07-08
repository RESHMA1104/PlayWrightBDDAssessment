const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "./reports/cucumber-json",
  reportPath: "./reports/multiple-cucumber-html/html-report",

  reportName: "DemoWebShop APP Automation Report",
  pageTitle: "DemoWebShop APP Test Execution Report",

  displayDuration: true,
  displayReportTime: true,

  metadata: {
    browser: {
      name: "Chromium",
      version: "Latest"
    },
    device: "Windows Desktop",
    platform: {
      name: "Windows",
      version: "11"
    }
  },

  customData: {
    title: "Execution Information",
    data: [
      { label: "Project", value: "DemoWebShop" },
      { label: "Application URL", value: "https://demowebshop.tricentis.com/register" },
      { label: "Framework", value: "Playwright + Cucumber BDD + TypeScript + POM" },
      { label: "Environment", value: "QA" },
      { label: "Execution Type", value: "Regression" },
      { label: "Cycle", value: "Sprint-1" }
    ]
  }
});