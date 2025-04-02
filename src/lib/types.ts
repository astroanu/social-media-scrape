export interface SocialMediaPost {
    link?: string
    previewAlt?: string,
    previewSrc?: string
    title?: string
    likesCount?: number
    repliesCount?: number
    locationName?: string
    locationLink?: string
    postedTime?: string
    media?: {
        mediaAlt?: string,
        mediaSrc?: string
    }[]
}
