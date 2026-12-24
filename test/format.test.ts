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

test('a row mismatch names the first row that differs', () => {
  expect(() => parse(aln.replace('s2   TTTA', 's3   TTTA'))).toThrow(
    'at row 2: expected s2, found s3 (2 rows in the first block, 2 in this one)',
  )
  expect(() => parse(aln.replace('s2   TTTA\n', ''))).toThrow(
    'expected s2, found no row (2 rows in the first block, 1 in this one)',
  )
})

test('throws when a later block has different rows', () => {
  expect(() =>
    parse(aln.replace('s2   TTTA\n', 's2   TTTA\ns3   CCCC\n')),
  ).toThrow(/do not match/)
  expect(() => parse(aln.replace('s2   TTTA\n', ''))).toThrow(/do not match/)
  expect(() => parse(aln.replace('s2   TTTA', 's3   TTTA'))).toThrow(
    /do not match/,
  )
})
