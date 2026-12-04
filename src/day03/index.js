import run from "aocrunner"
import { inputIterator, readSibling } from "../utils/index.js"

const buildGrid = (rawInput) => {
  const grid = []
  inputIterator(rawInput)((line) => {
    grid.push(line)
  })
  return grid
}

const isInBounds = (grid, row, col) => {
  const height = grid.length
  const width = grid[0]?.length ?? 0
  return row >= 0 && row < height && col >= 0 && col < width
}

const getCorners = (row, col, s) => [
  [row, col], // top-left
  [row, col + s], // top-right
  [row + s, col], // bottom-left
  [row + s, col + s], // bottom-right
]

const isTree = (cell) => cell === "#"

const collectTrees = (grid) => {
  const trees = []
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (isTree(grid[row][col])) trees.push([row, col])
    }
  }
  return trees
}

const otherCornersFromSide = ([r1, c1], [r2, c2]) => {
  const dx = r2 - r1
  const dy = c2 - c1
  return [
    [
      [r1 - dy, c1 + dx],
      [r2 - dy, c2 + dx],
    ],
    [
      [r1 + dy, c1 - dx],
      [r2 + dy, c2 - dx],
    ],
  ]
}

const isTreeAt = (grid, row, col) =>
  isInBounds(grid, row, col) && isTree(grid[row][col])

const squareKey = (corners) =>
  corners
    .map(([r, c]) => `${r},${c}`)
    .sort()
    .join("|")

const part1 = (rawInput) => {
  const grid = buildGrid(rawInput)
  const height = grid.length
  const width = grid[0]?.length ?? 0
  let count = 0

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      for (let s = 1; row + s < height && col + s < width; s++) {
        const corners = getCorners(row, col, s)
        const allTrees = corners.every(
          ([r, c]) => isInBounds(grid, r, c) && isTree(grid[r][c]),
        )
        if (allTrees) count++
      }
    }
  }

  return count
}

const part2 = (rawInput) => {
  const grid = buildGrid(rawInput)
  const trees = collectTrees(grid)
  const seen = new Set()

  for (let i = 0; i < trees.length; i++) {
    for (let j = i + 1; j < trees.length; j++) {
      const a = trees[i]
      const b = trees[j]

      for (const [c, d] of otherCornersFromSide(a, b)) {
        if (!isTreeAt(grid, c[0], c[1])) continue
        if (!isTreeAt(grid, d[0], d[1])) continue
        seen.add(squareKey([a, b, c, d]))
      }
    }
  }

  return seen.size
}

run({
  part1: {
    tests: [
      {
        // Paste the puzzle example into ./test.txt, set expected from the puzzle.
        input: readSibling(import.meta.url, "test.txt"),
        expected: 5,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: readSibling(import.meta.url, "test2.txt"),
        expected: 6,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // Keep true until example tests pass, then set false to run real input / submit.
  onlyTests: false,
})
