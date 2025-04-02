import { ElementHandle } from 'puppeteer'
import { wait } from '../../core/utils.js'
import { Navigator } from '../../core/navigator.js'
import { Browser } from '../browser.js'
import { Credential } from '../types.js'

export class Session extends Navigator {
    private USERNAME_SELECTOR = 'input[name="username"]'
    private PASSWORD_SELECTOR = 'input[name="password"]'
    private SUBMIT_BUTTON_SELECTOR = 'button[type="submit"]'

    private COOKIES_KEY = 'cookies'

    constructor(
        protected browser: Browser,
        private credentials: Credential
    ) {
        super()
    }

    public async login() {
        await this.browser.page.goto(this.INSTA_BASE_URL)

        if (!this.hasPreviousSession()) {
            await this.allowCookies()

            await this.loginWithCredentials()
        } else {
            await this.restoreCookies()
            await this.browser.page.goto(this.INSTA_BASE_URL)
        }

        await this.saveAllCookies()
    }

    hasPreviousSession() {
        return this.browser.dataStorage.hasRecord(this.getCookieStorageKey())
    }

    async restoreCookies() {
        const cookies = this.browser.dataStorage.retriveRecord(this.getCookieStorageKey())

        const client = await this.browser.page.createCDPSession()

        await client.send('Storage.setCookies', cookies as any)
    }

    async saveAllCookies() {
        const client = await this.browser.page.createCDPSession()

        const cookies = await client.send('Storage.getCookies')

        this.browser.dataStorage.storeRecord(this.getCookieStorageKey(), cookies)
    }

    async loginWithCredentials(inputFocusDelay = 1000) {
        await this.browser.page.waitForSelector(this.USERNAME_SELECTOR)
        await wait(inputFocusDelay)

        await this.browser.page.focus(this.USERNAME_SELECTOR)
        await this.browser.page.keyboard.type(this.credentials.username)

        await wait(inputFocusDelay)

        await this.browser.page.focus(this.PASSWORD_SELECTOR)
        await this.browser.page.keyboard.type(this.credentials.password)

        await wait(inputFocusDelay)

        await this.browser.page.click(this.SUBMIT_BUTTON_SELECTOR)

        await this.browser.page.waitForNavigation()
    }

    async allowCookies() {
        ;(await this.browser.page.$$('button')).forEach(async (button: ElementHandle) => {
            const text = await button.evaluate((x: any) => x.textContent)

            if (text == 'Allow all cookies') {
                button.click()

                return
            }
        })
    }

    private getCookieStorageKey() {
        return `${this.credentials.username}/${this.COOKIES_KEY}`
    }
}
