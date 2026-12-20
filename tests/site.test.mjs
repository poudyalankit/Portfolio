import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const root = new URL('../public/', import.meta.url)
const html = readFileSync(new URL('index.html', root), 'utf8')

test('all local images and icons exist', () => {
  for (const [, path] of html.matchAll(/(?:src="|href="|srcset="|, )\/([^", ]+)/g)) {
    assert.ok(existsSync(new URL(path, root)), path)
  }
})

test('experience updates across anniversaries and includes the last month of past roles', () => {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
  const role = (...dates) => ({
    parentElement: { querySelectorAll: () => dates.map(dateTime => ({ dateTime })) }
  })
  const current = role('2026-01')
  const past = role('2025-05', '2025-08')
  let today = new Date(2026, 11, 1)
  let refresh
  runInNewContext(script, {
    Date: class { constructor() { return today } },
    document: {
      querySelectorAll: () => [current, past],
      addEventListener(event, callback) {
        if (event === 'visibilitychange') refresh = callback
      }
    }
  })
  assert.equal(current.textContent, '11 mos')
  for (const [month, expected] of [[0, '<1 mo'], [1, '1 mo'], [12, '1 yr'], [13, '1 yr 1 mo'], [26, '2 yrs 2 mos']]) {
    today = new Date(2026, month, 1)
    refresh()
    assert.equal(current.textContent, expected)
    assert.equal(past.textContent, '4 mos')
  }
})
