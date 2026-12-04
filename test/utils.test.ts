import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { arrayUnique, getCliArg, wait } from '../src/core/utils.js'

describe('wait', () => {
    it('resolves after the given delay', async () => {
        const start = Date.now()
        await wait(50)
        assert.ok(Date.now() - start >= 45)
    })
})

describe('arrayUnique', () => {
    it('keeps the last item for each key', () => {
        const result = arrayUnique(
            [
                { link: 'a', n: 1 },
                { link: 'b', n: 2 },
                { link: 'a', n: 3 },
            ],
            'link'
        )
        assert.deepEqual(result, [
            { link: 'a', n: 3 },
            { link: 'b', n: 2 },
        ])
    })

    it('drops falsy entries', () => {
        const result = arrayUnique([null, { id: 1 }, undefined, { id: 1 }] as any[], 'id')
        assert.deepEqual(result, [{ id: 1 }])
    })

    it('returns an empty array for empty input', () => {
        assert.deepEqual(arrayUnique([], 'id'), [])
    })
})

describe('getCliArg', () => {
    const original = process.argv

    afterEach(() => {
        process.argv = original
    })

    it('reads "--key value" form', () => {
        process.argv = ['node', 'script', '--mode', 'follow']
        assert.equal(getCliArg('mode'), 'follow')
    })

    it('reads "--key=value" form', () => {
        process.argv = ['node', 'script', '--mode=unfollow']
        assert.equal(getCliArg('mode'), 'unfollow')
    })

    it('returns null when the arg is missing', () => {
        process.argv = ['node', 'script']
        assert.equal(getCliArg('mode'), null)
    })
})
