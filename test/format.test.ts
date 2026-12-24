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

test('pairwise ids may hold punctuation', () => {
  const pair = 'NM_001.1  ACGT\n          |||.\nsp|P1|A   ACGA\n'
  expect(parsePairwise(pair).alns).toEqual([
    { id: 'NM_001.1', seq: 'ACGT' },
    { id: 'sp|P1|A', seq: 'ACGA' },
  ])
})

test('a BLAST match line holding letters is not a third sequence', () => {
  const hsp = [
    'Query: 1 MKLSAIVSSK 10',
    '         L+S+  IVSS',
    'Sbjct: 5 ALLSQRIVSS 14',
  ].join('\n')
  expect(parsePairwise(hsp).alns).toEqual([
    { id: 'Query:', seq: 'MKLSAIVSSK' },
    { id: 'Sbjct:', seq: 'ALLSQRIVSS' },
  ])
})

test('throws when a later pairwise block names other rows', () => {
  const two =
    'ref 1 KILI 4\n      |:.|\nhit1 1 -VLL 3\n\nref 1 KILI 4\n      ||||\nhit2 1 -ILI 3\n'
  expect(() => parsePairwise(two)).toThrow(/expected hit1, found hit2/)
})

test('does not take an EMBOSS "Global:" header for the ids', () => {
  const old =
    'Global: PAPA vs CATL\nScore: 499.50\n\nPAPA 1 MAMI 4\n         |\nCATL 1 --MN 2\n'
  expect(() => parsePairwise(old)).toThrow(/do not match/)
})

// an EMBOSS row with no residues has no sequence column, so its end position
// is read as the sequence
test('throws when the two rows come out at different lengths', () => {
  const pair =
    'KV1K 101 GTKV 104\n         |.:.\nIF1Y   7 GGKN 10\n\nKV1K 105     104\n   \nIF1Y  11 RRRG 14\n'
  expect(() => parsePairwise(pair)).toThrow(/lengths differ/)
})

test('a long match line of letters takes linear time', () => {
  const start = performance.now()
  expect(() => parsePairwise('A'.repeat(40_000))).toThrow('No blocks parsed')
  expect(performance.now() - start).toBeLessThan(1000)
})
