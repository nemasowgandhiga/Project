const { testDataHelper } = require("./testDataHelper");

var pageData = {};
class dataHandler {
  constructor(moduletype, testType) {
    let testdatahelper = new testDataHelper();
    const dataset = testdatahelper.jsonreader(moduletype, testType);
    
    // Check if dataset is a function (generator) and invoke it to get data
    const actualData = typeof dataset === 'function' ? dataset() : dataset;
    
    if (actualData && Object.keys(actualData).length > 0) {
      let array = Object.keys(actualData);
      for (let index = 0; index < array.length; index++) {
        let fieldname = array[index];
        let value = actualData[fieldname];
        if (value !== null && value !== undefined && value !== '') {
          pageData[fieldname] = value;
        } else {
          console.warn(`Field '${fieldname}' has a null or empty value.`);
        }
      }
    } else {
      console.log("Data files are not present for this " + moduletype + " module");
    }
    this.pageData = pageData;
  }
}

module.exports = { dataHandler };