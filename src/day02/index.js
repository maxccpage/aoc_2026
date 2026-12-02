import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const colourIndexMap = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
}

const part1 = (rawInput) => {
  let current_color_index = 0
  let total_steps = 0

  for (let color of rawInput) {
    let target_index = colourIndexMap[color]
    let distance = target_index - current_color_index

    if (distance <= 0) {
      total_steps += distance + 6
    } else {
      total_steps += distance
    }

    current_color_index = target_index
  }

  return total_steps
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
        input: readSibling(import.meta.url, "test2.txt"),
        expected: 32,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // Keep true until example tests pass, then set false to run real input / submit.
  onlyTests: true,
})
