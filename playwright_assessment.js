const { chromium,webkit } = require("playwright");
const { expect } = require("@playwright/test");
require("dotenv").config();
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

(async () => {
  // const capabilities = {
  //   browserName: "Chrome", 
  //   browserVersion: "latest",
  //   "LT:Options": {
  //     platform: "Windows 10",
  //     build: "Playwright Lambda Test Build",
  //     name: "Playwright Lambda Test",
  //     user: process.env.LT_USERNAME,
  //     accessKey: process.env.LT_ACCESS_KEY,
  //     network: true,
  //     video: true,
  //     console: true,
  //   },
  // };

  // const browser = await chromium.connect({
  //   wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
  //     JSON.stringify(capabilities)
  //   )}`,
  // });

  const capabilities = {
        browserName: "pw-webkit", 
        browserVersion: "latest",
        "LT:Options": {
            platform: "macOS Sequoia",
            build: "Playwright Lambda Test Build",
            name: "Playwright Safari Lamda Test",
            user: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
            network: true,
            video: true,
            console: true,
        },
    };

    const browser = await webkit.connect({
        wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
            JSON.stringify(capabilities)
        )}`,
    });

  const page = await browser.newPage();

    // Test scenario 1
    // Opening TestMu Selenium Playground from
    await page.goto('https://www.testmuai.com/selenium-playground/');
    //Click “Simple Form Demo”
    await page.getByText('Simple Form Demo').click();
    //Validate that the URL contains “simple-form-demo”. 
    await expect(page).toHaveURL(/simple-form-demo/)
    //Create a variable for a string value, e.g., “Welcome to TestMu AI”
    const message = "Welcome to TestMu AI"
    //Use this variable to enter values in the “Enter Message” text box
    await page.getByPlaceholder('Please enter your Message').fill(message);
    //Wait for the page to load completely before clicking the “Get Checked Value” button
    await page.waitForLoadState("networkidle")
    // Click “Get Checked Value”
    await page.locator("//button[@id='showInput']").click()
    //Validate whether the same text message is displayed in the right-hand panel under the “Your Message:” section
    await expect(page.locator('#message')).toHaveText(message);
    console.log("Test Scenario 1 executed successfully.");
    
    // Test scenario 2
     //Open the https://www.testmuai.com/selenium-playground/ page and click “Drag & Drop Sliders”
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.getByText('Drag & Drop Sliders').click();
    //Select the slider “Default value 15” and drag the bar to make it 95 by validating whether the range value shows 95. 
    await page.waitForLoadState("networkidle")
    await page.locator("//h4[text()=' Default value 15']//following::input[@type='range'][1]").focus();
    for (let i = 15; i < 95; i++) {
        await page.keyboard.press('ArrowRight');
    }
    await expect(page.locator("//h4[text()=' Default value 15']//following::input[@type='range'][1] //following::output[1]")).toHaveText('95');
    console.log("Test Scenario 2 executed successfully.");

    // Test scenario 3
    //Open the https://www.testmuai.com/selenium-playground/ page and click “Input Form Submit”
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.getByText('Input Form Submit').click();
    //Click “Submit” without filling in any information in the form
    await page.waitForLoadState("networkidle")
    await page.getByRole('button', { name: 'Submit' }).click();
    //Assert “Please fill in the fields” error message
    const nameInput = await page.locator('#name')
    expect(await nameInput.evaluate(node => node.validationMessage)).toBe('Fill out this field');
    //Fill in Name, Email, and other fields
     await page.getByPlaceholder('Name', { exact: true }).fill('John');
    await page.getByPlaceholder('Email', { exact: true }).fill('john.doe@example.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('Passw0rd!');
    await page.getByPlaceholder('Company', { exact: true }).fill('Acme Corp');
    await page.getByPlaceholder('Website', { exact: true }).fill('https://example.com');
    await page.locator('select').selectOption({ label: 'United States' });
    await page.getByPlaceholder('City', { exact: true }).fill('New York');
    await page.getByPlaceholder('Address 1', { exact: true }).fill('1 Main Street');
    await page.getByPlaceholder('Address 2', { exact: true }).fill('Suite 100');
    await page.getByPlaceholder('State', { exact: true }).fill('NY');
    await page.getByPlaceholder('Zip code', { exact: true }).fill('10001');
    await page.waitForTimeout(2000); // 2 seconds
    //From the Country drop-down, select “United States” using the text property.  
    await page.locator("//select[@name='country']").selectOption({ label: 'United States' });
    //Click “Submit” and validate the success message “Thanks for contacting us, we will get back to you shortly.”
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Thanks for contacting us, we will get back to you shortly.')).toBeVisible();
    console.log("Test Scenario 3 executed successfully.");


  await browser.close();
})();