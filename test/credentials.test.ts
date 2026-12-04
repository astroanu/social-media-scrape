import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { after, before, describe, it } from 'node:test'
import { loadCredentials } from '../src/core/credentials.js'

describe('loadCredentials', () => {
    const originalCwd = process.cwd()
    let dir: string

    before(() => {
        dir = mkdtempSync(path.join(tmpdir(), 'credentials-'))
        mkdirSync(path.join(dir, 'data'))
        writeFileSync(
            path.join(dir, 'data', 'credentials.json'),
            JSON.stringify([
                { username: 'alice', password: 'a-pass' },
                { username: 'bob', password: 'b-pass' },
            ])
        )
        process.chdir(dir)
    })

    after(() => {
        process.chdir(originalCwd)
        rmSync(dir, { recursive: true, force: true })
    })

    it('returns the matching credential', () => {
        assert.deepEqual(loadCredentials('bob'), { username: 'bob', password: 'b-pass' })
    })

    it('returns undefined for an unknown user', () => {
        assert.equal(loadCredentials('carol'), undefined)
    })

    it('returns undefined when the file is missing', () => {
        rmSync(path.join(dir, 'data', 'credentials.json'))
        const origError = console.error
        console.error = () => {}
        try {
            assert.equal(loadCredentials('alice'), undefined)
        } finally {
            console.error = origError
        }
    })
})
