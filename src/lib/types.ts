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
