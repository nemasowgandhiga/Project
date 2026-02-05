const { expect } = require("@playwright/test");
const { BrowserContext } = require("puppeteer");
const { testConfig } = require("../../../baseConfig");
const { timeout } = require("puppeteer");

class webActions {
  constructor(page) {
    this.page = page;
  }

  async expectElementVisible(locator) {
    await expect(this.page.locator(locator)).toBeVisible();
  }

  async waitForElementToBeVisible(locator) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
  }

  async navigateToURL(url) {
    await this.page.goto(url);
  }

  async clickElement(locator) {
    await this.page.click(locator);
  }

  async enterText(locator, text) {
    await this.page.fill(locator, text);
  }

  async selectOptionByText(locator, option) {
    const dropdown = this.page.locator(locator);
    await dropdown.selectOption(option);
  }

  async selectOptionByIndex(locator, index) {
    const dropdown = this.page.locator(locator);
    await dropdown.selectOption(index);
  }

  async pageRefresh() {
    await this.page.reload();
  }

  async pageBack() {
    await this.page.goBack();
  }

  async pageForward() {
    await this.page.goForward();
  }

  async checkBoxCheck(locator) {
    await this.page.locator(locator).check();
  }
  async evaluateCheckBox(locator) {
    await this.page.evaluate(locator => {
      document.querySelector(locator).click();
    }, locator);
  }
  async checkResponseStatus(locator){
    const [response] = await Promise.all([
      this.page.waitForResponse(response => response.status() === 200),
      this.page.click(locator)
    ]);
           
    expect(response.status()).toBe(200);
  }

  async checkBoxCheckIsChecked(locator) {
    await this.page.locator(locator).isChecked().toBeTruthy();
  }

  async checkBoxCheckUnChecked(locator) {
    await this.page.locator(locator).uncheck();
  }
  async acceptAlert(alertText, verificationlocator, verficationText) {
    this.page.on("dialog", async (dialog) => {
      expect(dialog.message()).toEqual(alertText);
      await dialog.accept();
    });
    await expect(this.page.locator(verificationlocator)).toHaveText(
      verficationText
    );
  }

  async dismiss_Alert(alertMessage) {
    this.page.on("dialog", async (dialog) => {
      expect(dialog.message()).toEqual(alertMessage);
      await dialog.dismiss();
    });
  }

  async clickOnCheckbox(locator) {
    const element = this.page.locator(locator);
    if (await element.isVisible()) {
      await element.click();
    }
  }

  async clickOnRadiobutton(locator) {
    const element = this.page.locator(locator);
    if (await element.isVisible()) {
      await element.click();
    }
  }

  async isElementExists(elementLocator) {
    await expect(this.page.locator(elementLocator)).toHaveCount(1);
  }

  async isElementVisible(elementLocator) {
    try {
      const element = this.page.locator(elementLocator);
      return await element.isVisible();
    } catch (error) {
      return false;
    }
  }
  //Not used
  async isElementAvailable(elementLocator) {
    const eltAvailable = await this.page.waitForSelector(elementLocator, {
      visible: true,
    });
    if (await eltAvailable.isVisible()) {
      await eltAvailable.click();
    }
  }

  async verifyElementExists(elementLocator) {
    try {
      // Wait for the element to be attached to the DOM (timeout of 0 means no wait, just check presence)
      await this.page.waitForSelector(selector, {
        state: "attached",
        timeout: 0,
      });
      return true; // Element exists
    } catch (error) {
      return false; // Element does not exist
    }
  }

  async checkVisibleElement(elementLocator) {
    await this.waitForTimeout(10000);
    if (await this.page.locator(elementLocator).isVisible()) {
      return true;
    }
    return false;
  }

  async waitForElement(elementLocator) {
    await this.page.waitForSelector(elementLocator, { visible: true });
  }

  async waitForElementWithTimeout(elementLocator, timeoutms) {
    await this.page.waitForSelector(elementLocator, {
      visible: true,
      timeout: timeoutms,
    });
  }
  //To check if an element is visible and focus it
  async checkElement(elementLocator) {
    const elts = this.page.locator(elementLocator);
    const eltscount = await elts.count();
    if (eltscount > 0) {
      for (let i = 0; i < eltscount; i++) {
        if (await elts.nth(i).isVisible()) {
          await elts.nth(i).focus();
          break;
        }
      }
    }
    expect(eltscount, `Element ${elementLocator} does not exist`).not.toBe(0);
  }
  //To get the required attribute of the element
  async getElementAttribute(elementLocator, attributeName) {
    const attributeValue = await this.page
      .locator(elementLocator)
      .getAttribute(attributeName);
    return attributeValue;
  }
  //To check if hyperlink of the element works
  async verifyLink(eltLocator, expURL) {
    expURL = expURL.toString();
    let currentURL = "";
    //Need review
    if (expURL.substring(0, 1) == "/") {
      expURL = testConfig.baseStandardsStore + expURL.substring(1);
    }

    await this.clickElement(eltLocator);

    let context = await this.page.context();
    let pages = await context.pages();
    let pageCount = await pages.length;
    if (pageCount > 1) {
      currentURL = await pages[1].url();
      await pages[1].close();
    } else {
      currentURL = await this.page.url();
      await this.navigateToURL(testConfig.baseStandardsStore);
    }
    expect(currentURL).toContain(expURL);
  }

  async getTextContent(elementLocator) {
    let textContent = await this.page
      .locator(elementLocator)
      .first()
      .textContent();
    return textContent;
  }
  async countOfElement(elementLocator) {
    const dropdownlocator = this.page.locator(elementLocator);
    const count = await dropdownlocator.count();
    return count;
  }

  async availableOptionsfromElement(elementLocator) {
    const dropdownlocator = this.page.locator(elementLocator);
    const count = await dropdownlocator.count();
  }

  async countOfWindows() {
    const contextLocal = await this.page.context();
    contextLocal.on("page", async (page) => {
      await page.waitForLoadState();
    });

    const allPages = await contextLocal.pages();
    for (let i = 0; i < allPages.length; i++) {
      const title = await allPages[i].title();
    }
    return allPages.length;
  }

  async getTitleOfWindow() {
    const contextLocal = await this.page.context();
    contextLocal.on("page", async (page) => {
      await page.waitForLoadState();
    });

    const allPages = await contextLocal.pages();
    for (let i = 0; i < allPages.length; i++) {
      const title = await allPages[i].title();
    }
    return allPages.length;
  }

  async switchWindowByTitle(title) {
    const contextLocal = await this.page.context();
    contextLocal.on("page", async (page) => {
      await page.waitForLoadState();
    });

    const allPages = await contextLocal.pages();
    //const allwindows = await this.page.context().pages();

    let targetPage;
    for (let i = 0; i < allPages.length; i++) {
      let pageTitle = await allPages[i].title();
      if (pageTitle == title) {
        targetPage = allPages[i];
        break;
      }
    }
    await targetPage.bringToFront();

    return allPages.length;
  }

  async getSelectedElements(loc, textValueExpect) {
    await this.page.locator(loc).click();
    const count = await this.page.locator(loc).count();
    for (let i = 0; i < count; i++) {
      const textValueActual = await this.page.locator(loc).nth(i).textContent();
      if (textValueActual == textValueExpect) {
        await this.page.locator(loc).nth(i).click();
        break;
      }
    }
  }
  async ClickByCount(locator,count){
      for(let i=0;i<count;i++){
      await locator.nth(i).click();      
    }    
  }
  async hoverOnElement(hoverelement) {
    await this.page.hover(hoverelement);
  }

  async verifyEnteredText(locator, testdata) {
    const enterdata = await this.page.locator(locator).inputValue();

    if (enterdata != null && enterdata == testdata) {
      console.log("you have entered", enterdata);
    } else {
      console.log("you not have entered", enterdata);
    }
  }

  async verifyText(locator, testdata) {
    await expect(this.page.locator(locator)).toContainText(testdata);
  }

  async selectDropdown(dropdownlocator, options, text) {
    if (options == "value") {
      await dropdownlocator.selectOption({
        value: text,
      });
    } else if (options == "label") {
      await dropdownlocator.selectOption({
        label: text,
      });
    } else if (options == "index") {
      await dropdownlocator.selectOption({
        index: text,
      });
    }
  }

  async pageScroll(directionType, speedControl) {
    let scroll = async (args) => {
      const { direction, speed } = args;
      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const scrollHeight = () => document.body.scrollHeight;
      const start = direction === "down" ? 0 : scrollHeight();
      const shouldStop = (position) =>
        direction === "down" ? position > scrollHeight() : position < 0;
      const increment = direction === "down" ? 100 : -100;
      const delayTime = speed === "slow" ? 50 : 10;
      console.error(start, shouldStop(start), increment);
      for (let i = start; !shouldStop(i); i += increment) {
        window.scrollTo(0, i);
        await delay(delayTime);
      }
    };
    await this.page.evaluate(scroll, {
      direction: directionType,
      speed: speedControl,
    });
  }

  async dragAndDrop(originSelector, destinationSelector) {
    await originSelector.dragTo(this.page.locator(destinationSelector));
  }

  async dragAndDropdSecond(originSelector, destinationSelector) {
    // Seems like locator.dragTo is not reliable sometimes and following code is the suggested workaround
    // From https://github.com/microsoft/playwright/discussions/12454

    const originElement = await this.page.waitForSelector(originSelector);
    const destinationElement = await this.page.waitForSelector(
      destinationSelector
    );

    await originElement.hover();
    await this.page.mouse.down();
    const box = !(await destinationElement.boundingBox());
    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await destinationElement.hover();
    await this.page.mouse.up();
  }

  async rightClickOnElement(locatorEl) {
    await this.page.locator(locatorEl).click({
      button: "right",
    });
  }

  async clickOnVisibleElement(locatorEl) {
    if (await this.page.locator(locatorEl).isVisible()) {
      await this.page.locator(locatorEl).type("Hello");
    }
  }

  async doubleClickOnElement(locatorEl) {
    await this.page.locator(locatorEl).dblclick();
  }

  async clickOnElement(locatorEl) {
    await this.page.locator(locatorEl).click();
  }

  async focus(locatorEl) {
    await this.page.locator(locatorEl).focus();
  }

  async enterTestData(locatorEl, data) {
    await this.page.locator(locatorEl).type(data);
  }

  async switchToFrame(frameElement) {
    await this.page.frame(frameElement);
  }

  async switchToFrameByLocator(frameElement, locatorEl, testdata) {
    await this.page
      .frameLocator(frameElement)
      .locator(locatorEl)
      .type(testdata);
  }

  async switchToParentFrame() {
    await this.page.frame.parent_frame();
  }

  async clearText(locatorEl) {
    await this.page.locator(locatorEl).fill(" ");
  }

  async keyboardActions(actionsofkeyboard, locatorEl) {
    switch (actionsofkeyboard) {
      case "backspace":
        await this.page.locator(locatorEl).focus();
        await this.page.keyboard.press("Backspace");
        break;

      case "escape":
        await this.page.locator(locatorEl).focus();
        await this.page.keyboard.press("Escape");
        break;

      case "tab":
        await this.page.locator(locatorEl).focus();
        await this.page.keyboard.press("Tab");
        break;

      case "shiftDelete":
        await this.page.locator(locatorEl).focus();
        await this.page.keyboard.press("Shift+Delete");

      default:
        break;
    }
  }

  async getCookiesByparametermatching(url, value) {
    const cookiesList = await context.cookies(url);

    for (let i = 0; i < cookiesList.length - 1; i++) {
      if (cookiesList[i].name == "__gads") {
        console.log("Name of the cookie " + cookiesList[i].name);
        break;
      }
    }
  }

  async getCookiesByValue(url) {
    const contextLocal = await this.page.context();

    const cookiesList = await contextLocal.cookies(url);

    for (let i = 0; i < cookiesList.length - 1; i++) {
      console.log("Name of the cookie " + cookiesList[i].name);
    }
  }

  async sleep(ms) {
    return await new Promise((resolve) => setTimeout(resolve, ms));
  }

  async waitUntilLoad(page,locator) { 
    let loop = 0;  
    while (loop < 12) { 
      await page.reload();
      try {
        await page.waitForSelector(locator,{timeout: 5000 });
        break;
      } catch (error) {
        loop++;
      }
    } 
  }  
  async clickByFrame(page,loc1,loc2) { 
    let loop = 0;  
    while (loop < 12) { 
      await page.reload();
      try {
        await page.waitForSelector(loc1,{timeout:5000});
        await page.locator(loc1).click(loc2);
        break;
      } catch (error) {
        loop++;
      }
    } 
  } 
  async getCartValue(cartValueLocator) {
    const locator = this.page.locator(cartValueLocator);
    return await locator.innerText();
  }

  async waitForTimeout(timeout) {
    await this.page.waitForTimeout(timeout);
  }
  async clickElementIfAvailable(elementLocator) {
    try {
      const elt = await this.page.waitForSelector(elementLocator, { timeout: 5000 });
      if (await elt.isVisible()) {
        await elt.click();
      }
    } 
    catch (error) {}
  }

  async getCurrentUrl() {
    return await this.page.url();
  }

  async waitForNavigation(urlPattern, options = {}) {
    await this.page.waitForURL(urlPattern, { timeout: 30000, ...options });
  }

  async getAllTextContents(locator) {
    return await this.page.locator(locator).allTextContents();
  }

  async getInnerText(locator) {
    return await this.page.locator(locator).innerText();
  }

  async getInputValue(locator) {
    return await this.page.locator(locator).inputValue();
  }

  async selectOptionByValue(locator, value) {
    await this.page.selectOption(locator, value);
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async bringToFront() {
    await this.page.bringToFront();
  }

  async expectTextToBeVisible(text) {
    await expect(this.page.locator(`text=${text}`)).toBeVisible();
  }

  async expectTextToContain(locator, text) {
    await expect(this.page.locator(locator)).toContainText(text);
  }

  async expectToHaveValue(locator, value) {
    await expect(this.page.locator(locator)).toHaveValue(value);
  }

  async expectToHaveAttribute(locator, attribute, value) {
    await expect(this.page.locator(locator)).toHaveAttribute(attribute, value);
  }

  async expectUrlToContain(text) {
    expect(this.page.url()).toContain(text);
  }

  async expectUrlToMatch(pattern) {
    expect(this.page.url()).toMatch(pattern);
  }

  async waitForLoadState(state = 'domcontentloaded') {
    await this.page.waitForLoadState(state);
  }

  async waitForResponseStatus(locator, expectedStatus = 200) {
    const [response] = await Promise.all([
      this.page.waitForResponse(response => response.status() === expectedStatus),
      this.page.click(locator)
    ]);
    expect(response.status()).toBe(expectedStatus);
  }

  async filterLocator(locator, options) {
    return this.page.locator(locator).filter(options);
  }

  async getElementCount(locator) {
    return await this.page.locator(locator).count();
  }

  async getNthElement(locator, index) {
    return this.page.locator(locator).nth(index);
  }

  async clickNthElement(locator, index) {
    await this.page.locator(locator).nth(index).click();
  }

  async waitForSelectorHidden(locator, options = {}) {
    await this.page.waitForSelector(locator, { state: 'hidden', timeout: 10000, ...options });
  }

  async fillIframeField(iframeIndex, fieldLocator, value) {
    const iframe = this.page.locator('iframe').nth(iframeIndex);
    const frame = await iframe.contentFrame();
    await frame.locator(fieldLocator).fill(value);
  }
  
}

module.exports = { webActions };
