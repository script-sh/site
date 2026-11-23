export type TokenKind =
  | 'plain'
  | 'key'
  | 'string'
  | 'number'
  | 'punct'
  | 'prompt'
  | 'comment'
  | 'ok'
  | 'warn'
  | 'fail'
  | 'accent'
  | 'muted'

export type Token = { kind: TokenKind; text: string }
export type Line = Token[]
export type Language = 'json' | 'shell' | 'output' | 'text'

const JSON_TOKEN =
  /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|(true|false|null)|([{}[\],:])|(\s+)|([^\s"{}[\],:]+)/g

function jsonLine(line: string): Line {
  const tokens: Line = []
  for (const match of line.matchAll(JSON_TOKEN)) {
    const [, str, colon, num, literal, punct, space, other] = match
    if (str !== undefined) {
      tokens.push({ kind: colon ? 'key' : 'string', text: str })
      if (colon) tokens.push({ kind: 'punct', text: colon })
    } else if (num !== undefined) tokens.push({ kind: 'number', text: num })
    else if (literal !== undefined) tokens.push({ kind: 'number', text: literal })
    else if (punct !== undefined) tokens.push({ kind: 'punct', text: punct })
    else tokens.push({ kind: 'plain', text: space ?? other ?? '' })
  }
  return tokens
}

function shellLine(line: string): Line {
  if (line.startsWith('#')) return [{ kind: 'comment', text: line }]
  if (line.startsWith('$ ')) return [{ kind: 'prompt', text: '$ ' }, ...shellWords(line.slice(2))]
  return [{ kind: 'muted', text: line }]
}

function shellWords(text: string): Line {
  const hash = text.indexOf(' #')
  if (hash === -1) return [{ kind: 'plain', text }]
  return [
    { kind: 'plain', text: text.slice(0, hash) },
    { kind: 'comment', text: text.slice(hash) },
  ]
}

const OUTPUT_MARKS: [RegExp, TokenKind][] = [
  [/^(✓|ok\b|OK\b)/, 'ok'],
  [/^(✗|×|error\b|FAIL|refused)/, 'fail'],
  [/^(DRIFT|UNCHECKED|!|warning)/, 'warn'],
  [/^(→|●)/, 'accent'],
  [/^#/, 'comment'],
  [/^\$ /, 'prompt'],
]

function outputLine(line: string): Line {
  const trimmed = line.trimStart()
  const indent = line.slice(0, line.length - trimmed.length)
  for (const [pattern, kind] of OUTPUT_MARKS) {
    const match = trimmed.match(pattern)
    if (!match) continue
    if (kind === 'comment') return [{ kind, text: line }]
    if (kind === 'prompt')
      return [
        { kind, text: `${indent}$ ` },
        { kind: 'plain', text: trimmed.slice(2) },
      ]
    return [
      { kind: 'plain', text: indent },
      { kind, text: match[0] },
      { kind: 'plain', text: trimmed.slice(match[0].length) },
    ]
  }
  return [{ kind: 'plain', text: line }]
}

export function highlight(code: string, language: Language): Line[] {
  const lines = code.replace(/\n$/, '').split('\n')
  if (language === 'json') return lines.map(jsonLine)
  if (language === 'shell') return lines.map(shellLine)
  if (language === 'output') return lines.map(outputLine)
  return lines.map((text) => [{ kind: 'plain', text }])
}
