import { getCliArg } from './core/utils.js'
import { loadCredentials } from './core/credentials.js'
import { FileStorage } from './core/storage/file-storage.js'
import { Browser } from './lib/browser.js'
import { Profile, Session } from './lib/instagram/index.js'
import { CONNECTION_MODE } from './lib/types.js'

const mode = getCliArg<CONNECTION_MODE>('mode')

if (!mode) throw Error('mode must be passed as cli arg')

const browser = await new Browser(new FileStorage('./data')).open()

const credentials = loadCredentials('maple.tiger5025@eagereverest.com')

if (!credentials) throw Error('Cannot find credentials')

const session = new Session(browser, credentials)

await session.login()

const profile1 = new Profile(browser, 'tylepley')

await profile1.goToProfile()

if (mode == CONNECTION_MODE.FOLLOW) {
    await profile1.follow()
}

if (mode == CONNECTION_MODE.UNFOLLOW) {
    await profile1.unfollow()
}
