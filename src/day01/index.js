import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const getCountMap = (rawInput) => {
  const counts = {}

  inputIterator(rawInput)((line) => {
    const id = Number(line)
    counts[id] = (counts[id] || 0) + 1
  })

  return counts
}

const getProduct = (orderedSet) => {
  return orderedSet[0] * orderedSet[1] * orderedSet[2]
}

const part1 = (rawInput) => {
  const counts = getCountMap(rawInput)

  const ordered = Object.entries(counts).sort((a, b) => b[1] - a[1])

  const top3 = ordered.slice(0, 3).map(([id]) => Number(id))

  return getProduct(top3)
}

const part2 = (rawInput) => {
  const counts = getCountMap(rawInput)

  const ordered = Object.entries(counts).sort((a, b) => a[1] - b[1])

  const top3 = ordered.slice(0, 3).map(([id]) => Number(id))

  return getProduct(top3)
}

run({
  part1: {
    tests: [
      {
        // Paste the puzzle example into ./test.txt, set expected from the puzzle.
        input: readSibling(import.meta.url, "test.txt"),
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: readSibling(import.meta.url, "test.txt"),
        expected: 193050,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // Keep true until example tests pass, then set false to run real input / submit.
  onlyTests: true,
})
