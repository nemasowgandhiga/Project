var date = new Date();
var vccd =
  date.getFullYear() +
  ("0" + (date.getMonth() + 1)).slice(-2) +
  ("0" + date.getDate()).slice(-2) +
  ("0" + date.getHours()).slice(-2) +
  ("0" + date.getMinutes()).slice(-2) +
  ("0" + date.getSeconds()).slice(-2);
const devEnvConfig = {
  Project: "NEMA Automation",
  baseStandardsStore: "https://fd-ep-ss-dev-eus-01-hbgpbba4hch8d9e2.a03.azurefd.net/us",
  adminPortalURL: "https://nema-store-dev.medusajs.app/app/",
  Env: "dev",
  Language: "",
  elementFinderURL: "https://fd-ep-ss-dev-eus-01-hbgpbba4hch8d9e2.a03.azurefd.net/us",
};
const testEnvConfig = {
  Project: "NEMA Automation",
  baseStandardsStore: "https://fd-ep-ss-stg-eus-01-akfmd5cjfzajdber.a03.azurefd.net/us",
  adminPortalURL: "https://nema-store-stg.medusajs.app/app/",
  Env: "test",
  Language: "",
  elementFinderURL: "https://fd-ep-ss-stg-eus-01-akfmd5cjfzajdber.a03.azurefd.net/us",  
};
 
const envConfigs = {
  dev : devEnvConfig,
  test : testEnvConfig
}

const selectConfig = process.env.ENV || "dev";
const testConfig = envConfigs[selectConfig];

module.exports = { testConfig };