import { loadCredentials } from './core/credentials.js'
import { FileStorage } from './core/storage/file-storage.js'
import { Browser } from './lib/browser.js'
import { Profile, Session } from './lib/instagram/index.js'

const browser = await new Browser(new FileStorage('./data')).open()

const credentials = loadCredentials('maple.tiger5025@eagereverest.com')

if (!credentials) throw Error('Cannot find credentials')

const session = new Session(browser, credentials)

await session.login()

const profile1 = new Profile(browser, 'carlos___esp')

await profile1.goToProfile()

await profile1.retrivePosts()

const profile2 = new Profile(browser, 'temp.user')

await profile2.goToProfile()

await profile2.retrivePosts()

await browser.close(async () => await session.saveAllCookies())

console.log('done')
