import run from "aocrunner"
import { readSibling } from "../utils/index.js"

const makeAction = (token) => {
  const inner = token.slice(1, -1)

  if (inner === "oct") return (n) => Number(n.toString(8))
  if (inner === "bksp") return (n) => Math.floor(n / 10)

  if (inner.startsWith("*")) {
    const a = Number(inner.slice(1))
    return (n) => n * a
  }

  if (inner.startsWith("/")) {
    const a = Number(inner.slice(1))
    return (n) => Math.floor(n / a)
  }

  if (inner.includes("->")) {
    const [a, b] = inner.split("->")
    return (n) => Number(String(n).replaceAll(a, b))
  }

  return (n) => (n === 0 ? Number(inner) : Number(`${n}${inner}`))
}

const part1 = (rawInput) => {
  const buttons = rawInput.trim().split(/\s+/)

  const actions = buttons.map(makeAction)

  const reached = new Set()

  const explore = (value, depth) => {
    reached.add(value)
    if (depth === 3) return

    for (const action of actions) {
      explore(action(value), depth + 1)
    }
  }

  explore(0, 0)

  let sum = 0
  for (const n of reached) sum += n
  return sum
}

const part2 = (rawInput) => {
  const buttons = rawInput.trim().split(/\s+/)
  const actions = buttons.map(makeAction)

  const reached = new Set([0])
  const queue = [0]

  while (queue.length > 0) {
    const value = queue.shift()

    for (const action of actions) {
      const next = action(value)

      if (String(next).length > 4) continue
      if (reached.has(next)) continue

      reached.add(next)
      queue.push(next)
    }
  }

  let sum = 0
  for (const n of reached) sum += n
  return sum
}

run({
  part1: {
    tests: [
      {
        // Paste the puzzle example into ./test.txt, set expected from the puzzle.
        input: readSibling(import.meta.url, "test.txt"),
        expected: 4268,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: readSibling(import.meta.url, "test.txt"),
        expected: 35332647,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // Keep true until example tests pass, then set false to run real input / submit.
  onlyTests: false,
})
