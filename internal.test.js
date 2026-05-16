import { Builder, By, Key, until } from "selenium-webdriver";

describe("", () => {
    let driver;

    beforeAll(async () => {
        driver = await new Builder().forBrowser("chrome").build();
        await driver.manage().window().maximize();
    });

    afterAll(async () => {
        await driver.quit();
    });

    const setDelay = async () => {
        await driver.sleep(500);
    };

    /* -------------------------------------------------------------------------- */
    /*                          TEST #1: Title is "Home"                          */
    /* -------------------------------------------------------------------------- */
    it("Open http://localhost:3000 and check page title is 'Home'", async () => {
        await driver.get("http://localhost:3000/");
        await driver.getTitle().then((title) => {
            expect(title).toEqual("Home");
        });
        await setDelay();
    });

    /* -------------------------------------------------------------------------- */
    /*              TEST #2: Go to "Contact Us" page and verify title             */
    /* -------------------------------------------------------------------------- */
    it("Go to /contact and check page title is 'Contact Us'", async () => {
        await driver.get(driver.getCurrentUrl());
        const link = await driver.findElement(By.id("contactLink"));
        await link.click();
        await setDelay();
        await driver.wait(until.titleContains("Contact Us"), 4000);
        await driver.getTitle().then((title) => {
            expect(title).toEqual("Contact Us");
        });
        await setDelay();
    });

    /* -------------------------------------------------------------------------- */
    /*            TEST #3: Enter email, submit, and email is displayed            */
    /* -------------------------------------------------------------------------- */
    it("Submit 'thereisphil@gmail.com' to form and email is returned", async () => {
        await driver.get(driver.getCurrentUrl());
        const emailInput = await driver.findElement(By.id("formInput"));
        await emailInput.sendKeys("thereisphil@gmail.com");
        const submitBtn = await driver.findElement(By.id("formSubmit"));
        await submitBtn.click();
        await setDelay();
        const response = await driver.findElement(By.id("formMessage"));
        const message = await response.getText();
        expect(message).toContain("thereisphil@gmail.com");
    });
});
