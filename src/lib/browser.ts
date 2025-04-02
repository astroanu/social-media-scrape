import puppeteer, { Page, Browser as Chrome } from "puppeteer";

export class Browser {
    public page: Page
    private browser: Chrome

    async open() {
        this.browser = await puppeteer.launch({
            headless: false,
            args: [
                '--accept-lang=en',
                '--lang=en'
            ]
        });

        this.page = await this.browser.newPage()

        return this
    }

    async close(callback: Function, close = true) {
        await callback()

        if (close) {
            await this.browser.close()
        }
    }
}