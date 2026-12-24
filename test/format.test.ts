import { test, expect } from 'vitest'
import { parse, parsePairwise } from '../src/index.ts'

const aln = `CLUSTAL W (1.8)

s1   ACGT
s2   ACGA
     ***

s1   TTTT
s2   TTTA
     ***
`

test('CRLF line endings parse like LF', () => {
  expect(parse(aln.replaceAll('\n', '\r\n'))).toEqual(parse(aln))
})

test('a blank line holding spaces ends a block', () => {
  expect(parse(aln.replace('***\n\n', '***\n   \n'))).toEqual(parse(aln))
})

test('CRLF pairwise output parses like LF', () => {
  const pair = 'a ACGT\n  ||||\nb ACGT\n\na TT\n  ||\nb TT\n'
  expect(parsePairwise(pair.replaceAll('\n', '\r\n'))).toEqual(
    parsePairwise(pair),
  )
})
