import assert from 'node:assert/strict'
import {existsSync, readdirSync} from 'node:fs'
import {describe, it} from 'node:test'
import {problemsInForm, type ClientForm} from '@stasiosdesign/sanity-cms/protocol'

/* The client's forms (forms/) as the CMS package reads them: one with a
   problem would be left out of the Studio. Run with `npm test`. */

const folder = new URL('../forms/', import.meta.url)
const files = readdirSync(folder).filter((name) => name.endsWith('.ts') && name !== 'index.ts')
const forms = (
  await Promise.all(
    files.map(async (name) => {
      const found = Object.values(
        (await import(new URL(name, folder).href)) as Record<string, ClientForm>,
      )
      return found.map((form) => ({name, form}))
    }),
  )
).flat()
const ids = new Set(forms.map(({form}) => form.id))

describe('the forms', () => {
  for (const {name, form} of forms) {
    it(`"${form.title}" can be used`, () => {
      assert.deepEqual(problemsInForm(form), [])
      assert.equal(name, `${form.id}.ts`)
    })

    it(`"${form.title}" has its pictures, and links only to forms that are here`, () => {
      const words = JSON.stringify(form)
      for (const [, file] of words.matchAll(/"src":"(\/static\/[^"]+)"/g))
        assert.ok(existsSync(new URL(`..${file}`, import.meta.url)), file)
      for (const [, id = ''] of words.matchAll(/\]\(\/form\/([a-z0-9-]+)\)/g))
        assert.ok(ids.has(id), id)
    })
  }

  it('each has an id of its own', () => assert.equal(ids.size, forms.length))
})
