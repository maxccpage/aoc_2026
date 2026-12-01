/**
 * Shared helpers for day solutions.
 *
 * This repo uses ES Modules — include the `.js` extension on local imports.
 */
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

export const getFileContents = (filePath) => {
  try {
    return fs.readFileSync(`${process.cwd()}/${filePath}`, "utf-8")
  } catch (error) {
    throw new Error(`Failed to read file: ${error.message}`)
  }
}

/** Read a file next to the calling day module (e.g. test.txt). */
export const readSibling = (metaUrl, filename) => {
  const dir = path.dirname(fileURLToPath(metaUrl))
  try {
    return fs.readFileSync(path.join(dir, filename), "utf-8")
  } catch (error) {
    throw new Error(`Failed to read ${filename}: ${error.message}`)
  }
}

export const inputIterator = (rawInput, options = {}) => {
  const input = rawInput.split(options.file_delimiter || "\n")

  return (mapper) => {
    input.forEach((line, index) => {
      if (line) {
        mapper(line, index)
      }
    })
  }
}
