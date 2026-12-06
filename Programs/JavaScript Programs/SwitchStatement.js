const readline = require("node:readline/promises");
const {chromium, firefox, webkit} = require("playwright");

const rl = readline.createInterface({input: process.stdin, output: process.stdout});

async function mainMethod()
{
    const browserName = await rl.question("Enter any browserName(Chrome, Firefox, Safari): ");
    let browser;
    switch(browserName.toLowerCase().trim())
    {
        case "chrome":
            browser = await chromium.launch({headless: false});
            console.log("Chrome browser is launched.");
            break;
        case "firefox":
            browser = await firefox.launch({headless:false});
            console.log("Firefox browser is launched");
            break;
        case "safari":
            browser = await webkit.launch({headless:false});
            console.log("Safari browser is launched");
            break;
        default:
            console.log("Invalid browser name. Please enter Chrome, Firefox, or Safari.");
            rl.close();
            break;
    }
    
    const page = await browser.newPage();
    await page.goto("https://www.flipkart.com/");
    await browser.close();
    await rl.close();
}

mainMethod();