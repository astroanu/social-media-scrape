import { Navigator } from '../../core/navigator.js'
import { Browser } from '../browser.js'
import { arrayUnique, wait } from '../../core/utils.js'
import { SocialMediaPost } from '../types.js'

export class Profile extends Navigator {
    constructor(
        protected browser: Browser,
        private username: string
    ) {
        super()
    }

    async goToProfile(
        config: {
            waitDelay: number
        } = { waitDelay: 1000 }
    ) {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.username}`)

        await wait(config.waitDelay)
    }

    private async extractVisibleRows() {
        const posts: SocialMediaPost[] = []

        for (const row of await this.browser.page.$$(
            'main > div > div:nth-of-type(2) > div > div'
        )) {
            for (const post of await row.$$('div')) {
                for (const a of await post.$$('a')) {
                    const postData: SocialMediaPost = {}

                    postData.link = await a.evaluate((x: any) => x.getAttribute('href'))

                    for (const img of await a.$$('div:nth-of-type(1) > div:nth-of-type(1) img')) {
                        postData.previewSrc = await img.evaluate((x: any) => x.getAttribute('src'))
                        postData.previewAlt = await img.evaluate((x: any) => x.getAttribute('alt'))
                    }

                    posts.push(postData)
                }
            }
        }

        return posts
    }

    async savePosts(
        config: {
            scrollDelay: number
        } = {
            scrollDelay: 2000,
        }
    ) {
        let posts: SocialMediaPost[] = []

        let previousPosition = 0

        while (previousPosition < (await this.getCurrentScrollPosition())) {
            const extracted = await this.extractVisibleRows()

            posts = posts.concat(...extracted)

            previousPosition = await this.getCurrentScrollPosition()

            await this.browser.page.keyboard.press('End')

            await wait(config.scrollDelay)
        }

        this.browser.dataStorage.storeRecord(`${this.username}/posts`, arrayUnique(posts, 'link'))
    }

    private async getCurrentScrollPosition() {
        return (await this.browser.page.evaluate(
            "document.querySelector('main').scrollHeight"
        )) as number
    }
}
