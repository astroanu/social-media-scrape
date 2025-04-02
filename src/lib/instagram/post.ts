import { Navigator } from "../../core/navigator.js";
import { Browser } from "../browser.js";

export class Post extends Navigator {

    constructor(protected browser: Browser, private postLink: string) {
        super()
    }

    async viewPost() {
        await this.browser.page.goto(`${this.INSTA_BASE_URL}/${this.postLink}`)
    }

    async extractPostDetails(){
        
    }
}