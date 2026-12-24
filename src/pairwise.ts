import { assertSameRows, getFirstNonEmptyLine } from './util.ts'

function isRulerLine(line: string) {
  const trimmed = line.trim()
  if (!trimmed) {
    return false
  }
  const fields = trimmed.split(/\s+/)
  return fields.every(f => /^\d+$/.test(f))
}

function isSequenceLine(line: string) {
  const fields = line.trim().split(/\s+/)
  // an id has a letter or digit, which the "|:." match markup lacks
  return fields.length > 1 && /\w/.test(fields[0]!) && !isRulerLine(line)
}

function hasPositionNumbers(fields: string[]) {
  return fields.length >= 3 && /^\d+$/.test(fields[1]!)
}

function getSeqBounds(line: string, seqIndex: number) {
  const trimmed = line.trim()
  const fields = trimmed.split(/\s+/)
  const seq = fields[seqIndex]!
  const seqStart = line.indexOf(
    seq,
    line.indexOf(fields[0]!) + fields[0]!.length,
  )
  return [seqStart, seqStart + seq.length] as const
}

// Use the first block to get the sequence identifiers
export function parsePairwiseBlock(arr: Iterator<string>) {
  let line = getFirstNonEmptyLine(arr)
  const lines: string[] = []
  if (!line) {
    return undefined
  }

  while (line) {
    if (!isRulerLine(line)) {
      lines.push(line)
    }
    line = arr.next().value
  }

  // of three lines that all look like sequences the middle is the match line,
  // which in BLAST protein output holds letters. Clustal's is below its rows
  const block: string[] = []
  let consensusLine = ''
  if (lines.length === 3 && lines.every(l => isSequenceLine(l))) {
    block.push(lines[0]!, lines[2]!)
    consensusLine = lines[1]!
  } else {
    for (const l of lines) {
      if (isSequenceLine(l)) {
        block.push(l)
      } else {
        consensusLine = l
      }
    }
  }

  if (block.length === 0) {
    return undefined
  }

  const fields = block.map(s => s.trim().split(/\s+/))
  const firstField = fields[0]
  if (!firstField) {
    return undefined
  }
  const seqIndex = hasPositionNumbers(firstField) ? 2 : 1
  const [start, end] = getSeqBounds(block[0]!, seqIndex)
  const ids = fields.map(s => s[0]!)
  const seqs = fields.map(s => s[seqIndex]!)
  let consensus = consensusLine.slice(start, end)

  // handle if the consensus trailing whitespace got trimmed
  const firstSeq = seqs[0]
  if (firstSeq) {
    const remainder = firstSeq.length - consensus.length
    if (remainder > 0) {
      consensus += ' '.repeat(remainder)
    }
  }
  return {
    ids,
    seqs,
    consensus,
  }
}

export function parsePairwiseBlocks(arr: Iterator<string>) {
  let block
  const res = parsePairwiseBlock(arr)
  if (res !== undefined) {
    while ((block = parsePairwiseBlock(arr))) {
      assertSameRows(res.ids, block.ids)
      for (let i = 0; i < block.seqs.length; i++) {
        res.seqs[i] += block.seqs[i]!
      }
      res.consensus += block.consensus
    }
  }
  return res
}
