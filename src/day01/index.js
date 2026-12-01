import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const part1 = (rawInput) => {
  const counts = {}

  inputIterator(rawInput)((line) => {
    const id = Number(line)
    counts[id] = (counts[id] || 0) + 1
  })

  const ordered = Object.entries(counts).sort((a, b) => b[1] - a[1])

  const top3 = ordered.slice(0, 3).map(([id]) => Number(id))
  const product = top3[0] * top3[1] * top3[2]

  return product
}

const part2 = (rawInput) => {
  inputIterator(rawInput)((line, index) => {
    // Code here
  })

  return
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
        expected: "",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // Keep true until example tests pass, then set false to run real input / submit.
  onlyTests: true,
})
