import { Navigator } from '../../core/navigator.js'
import { Browser } from '../browser.js'
import { arrayUnique, wait } from '../../core/utils.js'
import { ROW_SELECTORS, SocialMediaPost } from '../types.js'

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

    private async extractVisibleRows(selector: ROW_SELECTORS) {
        const posts: SocialMediaPost[] = []

        await this.browser.page.waitForSelector(selector)

        for (const row of await this.browser.page.$$(selector)) {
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

    async retrivePosts(
        config: {
            scrollDelay: number
        } = {
            scrollDelay: 3000,
        }
    ) {
        let posts: SocialMediaPost[] = []

        let previousPosition = 0

        while (previousPosition < (await this.getCurrentScrollPosition())) {
            const extracted = await this.extractVisibleRows(ROW_SELECTORS.PROFILE_ROWS)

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

    async retriveSavedPosts(
        config: {
            scrollDelay: number
            maxPosts?: number
        } = {
            scrollDelay: 3000,
        }
    ) {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.username}/saved/all-posts/`)
        await wait(config.scrollDelay)

        let posts: SocialMediaPost[] = []

        let previousPosition = 0

        while (previousPosition < (await this.getCurrentScrollPosition())) {
            const extracted = await this.extractVisibleRows(ROW_SELECTORS.SAVED_POSTS_ROW)

            posts = posts.concat(...extracted)

            previousPosition = await this.getCurrentScrollPosition()

            await this.browser.page.keyboard.press('End')

            await wait(config.scrollDelay)

            if (config.maxPosts && posts.length > config.maxPosts) {
                break
            }
        }

        this.browser.dataStorage.storeRecord(
            `${this.username}/saved-posts`,
            arrayUnique(posts, 'link')
        )
    }

    async follow(
        config: {
            waitDelay: number
        } = {
            waitDelay: 5000,
        }
    ) {
        for (const button of await this.browser.page.$$(
            'main header > section:nth-of-type(2) div > button'
        )) {
            const text: string = await button.evaluate((x: any) => x.textContent)

            if (text.toLowerCase() == 'follow') {
                await button.click()
                await wait(config.waitDelay)
            }
        }
    }

    async unfollow(
        config: {
            waitDelay: number
        } = {
            waitDelay: 5000,
        }
    ) {
        for (const button of await this.browser.page.$$(
            'main header > section:nth-of-type(2) div > button div'
        )) {
            const text: string = await button.evaluate((x: any) => x.textContent)

            if (text.toLowerCase() == 'following') {
                await button.click()

                await wait(config.waitDelay)

                for (const button of await this.browser.page.$$('div > div > div > span > span')) {
                    const text: string = await button.evaluate((x: any) => x.textContent)

                    if (text.toLowerCase() == 'unfollow') {
                        await button.click()

                        await wait(config.waitDelay)
                    }
                }
            }
        }
    }
}
