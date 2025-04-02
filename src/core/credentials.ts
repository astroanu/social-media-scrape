import { readFileSync } from 'node:fs'
import { Credential } from '../lib/types.js'

export function loadCredentials(username: string) {
    try {
        const credentials = JSON.parse(
            readFileSync('./data/credentials.json').toString()
        ) as Credential[]

        return credentials.filter((entry: Credential) => {
            return entry.username == username
        })[0]
    } catch (e) {
        console.error(`Failed to load credentials for user ${username}`, e)
    }
}
