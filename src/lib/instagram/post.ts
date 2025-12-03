import { Navigator } from '../../core/navigator.js'
import { arrayUnique, wait } from '../../core/utils.js'
import { Browser } from '../browser.js'
import { SocialMediaPost } from '../types.js'
import fs from 'node:fs'
import https from 'node:https'

export class Post extends Navigator {
    constructor(
        protected browser: Browser,
        private username: string,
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
        let videoFound = false

        this.browser.page.on('response', async (response) => {
            const url = response.url()
            if (url.includes('.mp4') && !videoFound) {
                videoFound = true
                this.downloadVideo(
                    this.removeQueryParams(url, ['bytestart', 'byteend']),
                    this.username,
                    this.postLink
                )
            }
        })

        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.postLink}`, {
            waitUntil: 'networkidle2',
        })
        await wait(config.waitDelay)
    }

    private removeQueryParams(url: string, paramsToRemove: string[]) {
        const urlObj = new URL(url)

        paramsToRemove.forEach((param) => {
            urlObj.searchParams.delete(param)
        })

        return urlObj.toString()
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
            for (const image of await this.browser.page.$$('li img[alt^="Photo by "]')) {
                attachments.push({
                    mediaSrc: await image.evaluate((x: any) => x.getAttribute('src')),
                    mediaAlt: await image.evaluate((x: any) => x.getAttribute('alt')),
                })
            }

            hasMoreImages = await this.hasMoreImages()

            await (await this.getNextButton())?.click()
            await wait(config.nextAttachmentDelay)
        }

        for (const video of await this.browser.page.$$('video')) {
            attachments.push({
                mediaSrc: await video.evaluate((x: any) => x.getAttribute('src')),
            })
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

        for (const time of await this.browser.page.$$(
            'article > div > div > div:nth-of-type(2) time'
        )) {
            post.postedTime = await time.evaluate((x: any) => x.getAttribute('datetime'))

            break
        }

        return post
    }

    async downloadVideo(url: string, username: string, fileName: string) {
        const destPath: string = `./data/${username}/videos`
        fs.mkdirSync(destPath, { recursive: true })

        const file = fs.createWriteStream(`${destPath}/${this.toFolderName(fileName)}.mp4`)
        https.get(url, (res) => {
            res.pipe(file)
            file.on('finish', () => {
                file.close()
                console.log('downloaded')
                return true
            })
        })
    }

    toFolderName(input: string) {
        return input
            .trim()
            .replace(/^\/+|\/+$/g, '') 
            .replace(/\//g, '_') 
            .replace(/[^a-zA-Z0-9-_]/g, '')
    }
}
