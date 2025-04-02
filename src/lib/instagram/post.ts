import { Navigator } from '../../core/navigator.js'
import { arrayUnique, wait } from '../../core/utils.js'
import { Browser } from '../browser.js'
import { SocialMediaPost } from '../types.js'

export class Post extends Navigator {
    constructor(
        protected browser: Browser,
        private postLink: string
    ) {
        super()
    }

    async viewPost(
        config: {
            waitDelay: number
        } = {
            waitDelay: 1000,
        }
    ) {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.postLink}`)
        await wait(config.waitDelay)
    }

    private async getNextButton() {
        for (const btn of await this.browser.page.$$('button[aria-label="Next"]')) {
            return btn
        }
    }

    private async hasMoreImages() {
        return (await this.getNextButton()) ? true : false
    }

    async extractPostDetails(
        config: {
            waitDelay: number
            nextAttachmentDelay: number
        } = {
            waitDelay: 1000,
            nextAttachmentDelay: 2000,
        }
    ) {
        const post: SocialMediaPost = {}
        const attachments = []
        let hasMoreImages = true

        while (hasMoreImages) {
            for (const image of await this.browser.page.$$(
                'article > div > div:nth-of-type(1) div > img'
            )) {
                attachments.push({
                    mediaSrc: await image.evaluate((x: any) => x.getAttribute('src')),
                    mediaAlt: await image.evaluate((x: any) => x.getAttribute('alt')),
                })
            }

            hasMoreImages = await this.hasMoreImages()

            await (await this.getNextButton())?.click()
            await wait(config.nextAttachmentDelay)
        }

        post.attachments = arrayUnique(attachments, 'mediaSrc')

        for (const location of await this.browser.page.$$(
            'article > div > div:nth-of-type(2) header > div:nth-of-type(2) div > a'
        )) {
            post.locationName = (await location.evaluate((x: any) => x.text)) || null
            post.locationLink =
                (await location.evaluate((x: any) => x.getAttribute('href'))) || null
        }

        for (const title of await this.browser.page.$$(
            'article > div > div:nth-of-type(2) div > h1'
        )) {
            post.title = await title.evaluate((x: any) => x.textContent)

            break
        }

        for (const time of await this.browser.page.$$('article > div > div:nth-of-type(2) time')) {
            post.postedTime = await time.evaluate((x: any) => x.getAttribute('datetime'))

            break
        }

        return post
    }
}
