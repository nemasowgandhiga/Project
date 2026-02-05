const { testDataHelper } = require("./testDataHelper");
const fs = require("fs");
const path = require("path");
const { Console } = require("console");
let webpageLocatorsBasePath = "/locators/";

let elements;
class locatorFinder {
  constructor(fileName, page) {
    this.page = page;
    let dataHelper = new testDataHelper();
    let filePath = webpageLocatorsBasePath + fileName + ".json";
    elements = dataHelper.loadobject(filePath);
  }

  async getElementName(key) {
    let allLocators = elements[key];
    if (allLocators instanceof Array) {
      for (let i = 0; i < allLocators.length; i++) {
        const count = await this.page.locator(allLocators[i]).count();
        if (count > 0) {
          return "" + allLocators[i];
        }
      }
    } else {
      return "" + allLocators;
    }
  }
}

module.exports = { locatorFinder };
