import { Navigator } from '../../core/navigator.js'
import { Browser } from '../browser.js'
import { wait } from '../../core/utils.js'
import { SocialMediaPost } from '../types.js'

export class Profile extends Navigator {
    constructor(
        protected browser: Browser,
        private username: string
    ) {
        super()
    }

    async goToProfile() {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.username}`)

        await wait(3000)
    }

    private async extractVisibleRows() {
        const posts: SocialMediaPost[] = []

        for (const a of await this.browser.page.$$('main div > a')) {
            const postData: SocialMediaPost = {}

            postData.link = await a.evaluate((x: any) => x.getAttribute('href'))

            for (const img of await a.$$('div > img')) {
                postData.previewSrc = await img.evaluate((x: any) => x.getAttribute('src'))
                postData.previewAlt = await img.evaluate((x: any) => x.getAttribute('alt'))
            }

            posts.push(postData)
        }

        return posts
    }

    async savePosts() {
        let posts: SocialMediaPost[] = []

        let previousPosition = 0

        while (previousPosition < (await this.getCurrentScrollPosition())) {
            const extracted = await this.extractVisibleRows()

            posts = posts.concat(...extracted)

            await wait(1000)

            previousPosition = await this.getCurrentScrollPosition()

            await this.browser.page.keyboard.press('End')

            await wait(2000)
        }

        this.browser.dataStorage.storeRecord(`${this.username}/posts`, [
            ...new Map(posts.filter(Boolean).map((item) => [item.link, item])).values(),
        ])
    }

    private async getCurrentScrollPosition() {
        return (await this.browser.page.evaluate(
            "document.querySelector('main').scrollHeight"
        )) as number
    }
}
