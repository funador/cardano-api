const assert = require('assert')
const fs = require('fs')
const path = require('path')
const { endpoints } = require('../lib/config')

describe('typescript declarations', () => {
  const dts = fs.readFileSync(path.join(__dirname, '../lib/cardano.d.ts'), 'utf8')

  endpoints.forEach(({ method }) => {
    it(`should declare cardano.${method}()`, () => {
      assert.ok(new RegExp(`^\\s+${method}<`, 'm').test(dts), `${method} is missing from lib/cardano.d.ts`)
    })
  })
})
