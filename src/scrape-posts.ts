import { loadCredentials } from './core/credentials.js'
import { FileStorage } from './core/storage/file-storage.js'
import { wait } from './core/utils.js'
import { Browser } from './lib/browser.js'
import { Post, Session } from './lib/instagram/index.js'
import { SocialMediaPost } from './lib/types.js'
import { readFileSync } from 'node:fs'

const browser = await new Browser(new FileStorage('./data')).open()

const credentials = loadCredentials('maple.tiger5025@eagereverest.com')

if (!credentials) throw Error()

const session = new Session(browser, credentials)

await session.login()

const posts = JSON.parse(
    readFileSync('./data/carlos___esp/posts.json').toString()
) as SocialMediaPost[]

for (const p of posts) {
    const link = (p as any as SocialMediaPost)?.link

    if (link) {
        const post = new Post(browser, link)

        await post.viewPost()

        await post.extractPostDetails()

        await wait(3000000)
    }
}

await browser.close(async () => await session.saveAllCookies(), false)

console.log('done')
