export interface SocialMediaPost {
    link?: string
    previewAlt?: string
    previewSrc?: string
    title?: string
    likesCount?: number
    repliesCount?: number
    locationName?: string
    locationLink?: string
    postedTime?: string
    attachments?: SocialMediaPostAttachment[]
}

export interface SocialMediaPostAttachment {
    mediaAlt?: string
    mediaSrc?: string
}

export interface Credential {
    username: string
    password: string
}

export enum CONNECTION_MODE {
    FOLLOW = 'follow',
    UNFOLLOW = 'unfollow',
}

export enum ROW_SELECTORS {
    PROFILE_ROWS = 'main > div > div> div:nth-of-type(2) > div > div',
    SAVED_POSTS_ROW = 'article > div > div',
}
