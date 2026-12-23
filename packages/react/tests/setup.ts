import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

import "../src/styles/tokens.css"
import "../src/styles/styles.css"

import { clearToasts } from "../src/lib/toast-store"

afterEach(() => {
  cleanup()
  clearToasts()
})
