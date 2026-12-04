# social-media-scrape

Puppeteer-based Instagram scraper written in TypeScript. It logs in with saved credentials, reuses the session cookies between runs, and stores results as JSON files.

## Features

- Log in once and reuse cookies on later runs
- Scrape the posts of a profile
- Scrape the saved posts of the logged-in account
- Scrape details for each saved post
- Follow or unfollow a profile

## Requirements

- Node.js 22+
- A desktop environment (the browser runs with `headless: false`)

## Setup

```sh
npm install
```

Copy the sample files and fill in your details (the `data` folder is git-ignored):

```sh
mkdir -p data && cp sample-data/credentials.json data/credentials.json
```

`data/credentials.json` format:

```json
[{ "username": "your_username", "password": "your_password" }]
```

## Usage

| Command                   | What it does                                                            |
| ------------------------- | ----------------------------------------------------------------------- |
| `npm run scrape:profile`  | Scrapes posts of the profiles listed in `src/scrape-profile.ts`         |
| `npm run scrape:saved`    | Scrapes saved posts of the logged-in account                            |
| `npm run scrape:posts`    | Scrapes details for every link in `data/<username>/saved-posts.json`    |
| `npm run conn:follow`     | Follows the profile set in `src/connetions.ts`                          |
| `npm run conn:unfollow`   | Unfollows the profile set in `src/connetions.ts`                        |
| `npm test`                | Runs the unit tests                                                     |
| `npm run format`          | Formats the code with Prettier                                          |

Target usernames and the credential entry to use are hardcoded in the entry scripts (`src/scrape-*.ts`, `src/connetions.ts`). Edit them before running.

## Output

All output goes to `./data`:

```
data/
  credentials.json
  <username>/
    cookies.json         saved session cookies
    posts.json           posts of a scraped profile
    saved-posts.json     saved posts
    post-details.json    details of each saved post
```

[sample-data/](sample-data/) holds example files: `credentials.json` and `saved-posts.json` (the input shape for `scrape:posts`, placed at `data/<username>/saved-posts.json`).

## Project layout

```
src/
  core/        credentials loading, CLI args, helpers, JSON file storage
  lib/         browser wrapper, shared types
  lib/instagram/  session (login), profile, post scrapers
  scrape-*.ts, connetions.ts   entry points
test/          unit tests
```

## Tests

```sh
npm test
```

Tests use the built-in `node:test` runner via `tsx`. They cover the local logic (utils, file storage, credential loading) and use real temp files. They do not hit Instagram.

## Disclaimer

Automated access may violate Instagram's Terms of Use. Use at your own risk and only on accounts you own or have permission to access.

## License

MIT (see [LICENSE](LICENSE)).
