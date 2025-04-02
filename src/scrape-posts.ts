import { loadCredentials } from "./core/credentials.js";
import { wait } from "./core/utils.js";
import { Browser } from "./lib/browser.js";
import { Post, Session } from "./lib/instagram/index.js";
import { SocialMediaPost } from "./lib/types.js";

const browser = await new Browser().open();

const credentials = loadCredentials("maple.tiger5025@eagereverest.com");

if (!credentials) throw Error();

const session = new Session(browser, credentials);

await session.login();

for (const p of posts) {
  const link = (p as any as SocialMediaPost)?.link;

  if (!link) {
    continue;
  }

  const post = new Post(browser, link);

  await post.viewPost();

  await wait(3000000);
}

await browser.close(async () => await session.saveAllCookies(), false);

console.log("done");
