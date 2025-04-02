import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { IStorage } from './storage.js'

export class FileStorage implements IStorage {
    constructor(protected location: string) {}

    retriveRecord<T>(key: string) {
        return <T>JSON.parse(readFileSync(`${this.location}/${key}.json`).toString())
    }

    storeRecord<T>(key: string, record: T) {
        const fileName = `${this.location}/${key}.json`
        this.mkDirpath(path.dirname(fileName))

        writeFileSync(fileName, JSON.stringify(record))
    }

    hasRecord(key: string) {
        return existsSync(`${this.location}/${key}.json`)
    }

    private mkDirpath(path: string) {
        if (!existsSync(path)) {
            mkdirSync(path, { recursive: true })
        }
    }
}
