import puppeteer from 'puppeteer';
import { spawn } from 'child_process';

const server = spawn('npm', ['run', 'dev'], { shell: true });

setTimeout(async () => {
    try {
        const browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();

        page.on('console', msg => console.log('BROWSER_LOG:', msg.type(), msg.text()));
        page.on('pageerror', err => console.error('BROWSER_ERROR:', err.message));
        page.on('requestfailed', request => {
            console.log('REQUEST_FAILED:', request.url(), request.failure().errorText);
        });

        await page.goto('http://localhost:5173', { waitUntil: 'load', timeout: 15000 });

        const html = await page.evaluate(() => document.body.innerHTML);
        console.log("HTML length:", html.length);

        const bodyStyles = await page.evaluate(() => {
            const body = document.body;
            const styles = window.getComputedStyle(body);
            return `Body -> Color: ${styles.color}, Bg: ${styles.backgroundColor}`;
        });
        console.log("Body Styles:", bodyStyles);

        const rootStyles = await page.evaluate(() => {
            const root = document.getElementById('root');
            if (!root) return "No root";
            const styles = window.getComputedStyle(root);
            return `Display: ${styles.display}, Height: ${styles.height}, Bg: ${styles.backgroundColor}`;
        });
        console.log("Root Styles:", rootStyles);

        await browser.close();
        server.kill();
        process.exit(0);
    } catch (e) {
        console.error("TEST FAILED:", e);
        server.kill();
        process.exit(1);
    }
}, 6000);
