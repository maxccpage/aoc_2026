import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const canPrintWithLength = (barcode, len) => {
  const slot = Array(len).fill(null)

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i]
    if (color === "?") continue

    const k = i % len
    if (slot[k] === null) {
      slot[k] = color
    } else if (slot[k] !== color) {
      return false // two known colors fight for the same stamp slot
    }
  }

  return true
}

const minInstructions = (barcode) => {
  for (let len = 1; len <= barcode.length; len++) {
    if (canPrintWithLength(barcode, len)) return len
  }
  return barcode.length
}

const part1 = (rawInput) => {
  let total = 0
  inputIterator(rawInput)((line) => {
    total += minInstructions(line)
  })
  return total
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
        expected: 16,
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
  onlyTests: false,
})
