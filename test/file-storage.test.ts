import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { after, before, describe, it } from 'node:test'
import { FileStorage } from '../src/core/storage/file-storage.js'

describe('FileStorage', () => {
    let dir: string
    let storage: FileStorage

    before(() => {
        dir = mkdtempSync(path.join(tmpdir(), 'file-storage-'))
        storage = new FileStorage(dir)
    })

    after(() => rmSync(dir, { recursive: true, force: true }))

    it('reports missing records', () => {
        assert.equal(storage.hasRecord('nope'), false)
    })

    it('stores and retrieves a record', () => {
        storage.storeRecord('simple', { a: 1 })
        assert.equal(storage.hasRecord('simple'), true)
        assert.deepEqual(storage.retriveRecord('simple'), { a: 1 })
    })

    it('creates nested directories for namespaced keys', () => {
        storage.storeRecord('user/posts', [{ link: 'x' }])
        assert.deepEqual(storage.retriveRecord('user/posts'), [{ link: 'x' }])
    })

    it('overwrites an existing record', () => {
        storage.storeRecord('over', 1)
        storage.storeRecord('over', 2)
        assert.equal(storage.retriveRecord('over'), 2)
    })

    it('throws when retrieving a missing record', () => {
        assert.throws(() => storage.retriveRecord('missing'))
    })
})
