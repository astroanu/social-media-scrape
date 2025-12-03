import { loadCredentials } from './core/credentials.js'
import { FileStorage } from './core/storage/file-storage.js'
import { Browser } from './lib/browser.js'
import { Profile, Session } from './lib/instagram/index.js'

const browser = await new Browser(new FileStorage('./data')).open()

const credentials = loadCredentials('sothirstyyoo')

if (!credentials) throw Error('Cannot find credentials')

const session = new Session(browser, credentials)

await session.login()

const profile1 = new Profile(browser, credentials.username)

await profile1.retriveSavedPosts({
    scrollDelay: 5000,
    maxPosts: 10,
})

await browser.close(async () => await session.saveAllCookies(), false)

console.log('done')
