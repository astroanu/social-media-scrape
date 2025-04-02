import { Navigator } from '../../core/navigator.js'
import { wait } from '../../core/utils.js'
import { Browser } from '../browser.js'

export class Post extends Navigator {
    constructor(
        protected browser: Browser,
        private postLink: string
    ) {
        super()
    }

    async viewPost() {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.postLink}`)
    }

    async extractPostDetails() {
        await wait(2000)

        for (const article of await this.browser.page.$$('article div > img')) {
            const html = await article.evaluate((x: any) => x.outerHTML)

            console.log(html)
        }
    }
}
