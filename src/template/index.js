import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const part1 = (rawInput) => {
  inputIterator(rawInput)((line, index) => {
    // Code here
  })

  return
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
        expected: "",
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
