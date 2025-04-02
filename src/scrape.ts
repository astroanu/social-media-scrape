import { wait } from "./core/utils.js";
import { Browser } from "./lib/browser.js";
import { Post } from "./lib/post.js";
import { Profile } from "./lib/profile.js";
import { Session } from "./lib/session.js";
import { IntaPost } from "./lib/types.js";

const browser = await new Browser().open()

const session = new Session(browser, {
    username: "maple.tiger5025@eagereverest.com",
    password: 'ng##S45w^y6T!358RRfW',
})

await session.login()

const profile1 = new Profile(browser, 'carlos___esp')

await profile1.viewProfile()

const posts = await profile1.extractPosts()

for (const p of posts) {

    const link = (p as any as IntaPost)?.link

    if (!link) {
        continue
    }

    const post = new Post(browser, link)

    await post.viewPost()

    await wait(3000000)
}

await browser.close(async () => await session.saveAllCookies(), false)

console.log('done')