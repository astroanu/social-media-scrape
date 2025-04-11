import { loadCredentials } from './core/credentials.js'
import { FileStorage } from './core/storage/file-storage.js'
import { Browser } from './lib/browser.js'
import { Post, Session } from './lib/instagram/index.js'
import { SocialMediaPost } from './lib/types.js'
import { readFileSync, writeFileSync } from 'node:fs'

const browser = await new Browser(new FileStorage('./data')).open()

const credentials = loadCredentials('maple.tiger5025@eagereverest.com')

if (!credentials) throw Error('Cannot find credentials')

const session = new Session(browser, credentials)

await session.login()

const username = 'temp.user'

const posts = JSON.parse(
    readFileSync(`./data/${username}/posts.json`).toString()
) as SocialMediaPost[]

const extracted = []

for (const p of posts) {
    const link = (p as any as SocialMediaPost)?.link

    if (link) {
        const post = new Post(browser, link)

        await post.viewPost()

        const postDetails = await post.extractPostDetails()

        extracted.push(postDetails)
    }
}

writeFileSync(`./data/${username}/post-details.json`, JSON.stringify(extracted))

await browser.close(async () => await session.saveAllCookies())

console.log('done')
