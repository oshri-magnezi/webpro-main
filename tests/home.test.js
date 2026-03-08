const puppeteer = require("puppeteer");

jest.setTimeout(30000);

describe("Home Page", () => {

  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
    headless: "new",
    args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
        "--single-process"
    ]
    });    
    page = await browser.newPage();
    await page.goto("http://localhost:4000/src/home-page/home-page.html");
  });

  afterAll(async () => {
    await browser.close();
  });

  test("page title exists", async () => {
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test("header text appears", async () => {
    const header = await page.$eval("h1", el => el.textContent);
    expect(header).toContain("welcome");
  });

  test("sort select exists", async () => {
    const selectExists = await page.$("#sort-select");
    expect(selectExists).not.toBeNull();
  });

  test("cart button exists", async () => {
    const button = await page.$("#cart-button");
    expect(button).not.toBeNull();
  });

});