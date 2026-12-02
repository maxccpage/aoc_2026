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

const distanceBetween = (fromIndex, toIndex) => {
  const distance = toIndex - fromIndex
  return distance <= 0 ? distance + 6 : distance
}

const part1 = (rawInput) => {
  let current_color_index = 0
  let total_steps = 0

  for (let color of rawInput) {
    const target_index = colourIndexMap[color]
    total_steps += distanceBetween(current_color_index, target_index)
    current_color_index = target_index
  }

  return total_steps
}

const part2 = (rawInput) => {
  const colorCounts = {}
  for (const color of rawInput) {
    colorCounts[color] = (colorCounts[color] || 0) + 1
  }

  let current_color_index = 0
  let total_steps = 0

  for (let i = 0; i < rawInput.length; i++) {
    let bestColor = null
    let bestDistance = -1

    for (const color of Object.keys(colorCounts)) {
      if (colorCounts[color] === 0) continue

      const d = distanceBetween(current_color_index, colourIndexMap[color])
      if (d > bestDistance) {
        bestDistance = d
        bestColor = color
      }
    }

    total_steps += bestDistance
    colorCounts[bestColor] -= 1
    current_color_index = colourIndexMap[bestColor]
  }

  return total_steps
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
  onlyTests: false,
})
