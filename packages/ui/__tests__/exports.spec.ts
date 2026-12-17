import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as {
  exports: Record<string, { types?: string; import?: string; require?: string; }>;
}

describe('package exports', () => {
  it('exposes the datepicker subpath for lazy loading', () => {
    expect(pkg.exports['./datepicker']).toEqual({
      types: './lib/components/datepicker/index.d.ts',
      import: './lib/components/datepicker/XDatepicker.js',
    })
  })
})
