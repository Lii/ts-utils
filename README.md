# ts-utils

[![CI](https://github.com/Lii/ts-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Lii/ts-utils/actions/workflows/ci.yml)

Small, typed utility functions for TypeScript projects. Each lives in its own file under `src/` with no runtime dependencies, so you can copy what you need.

## Functions

| Function | What it does |
| --- | --- |
| `chunk` | Split an array into pieces of a fixed size |
| `clamp` | Restrict a number to a range |
| `debounce` | Delay calls until they stop arriving |
| `formatBytes` | Format a byte count as readable text |
| `groupBy` | Group items by a computed key |
| `memoize` | Cache results of a single-argument function |
| `omit` | Copy an object without the listed keys |
| `pick` | Copy only the listed keys from an object |
| `range` | Build a list of numbers with a step |
| `retry` | Retry an async task with exponential backoff |
| `sleep` | Wait for a number of milliseconds |
| `slugify` | Turn text into a URL slug |
| `throttle` | Run a function at most once per interval |
| `uniqueBy` | Remove duplicates by a computed key |

## Example

```ts
import { chunk, retry, slugify } from "./src/index";

chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
slugify("Hello, World!"); // "hello-world"
await retry(() => fetch("/api/health"), { attempts: 5 });
```

## Development

```sh
npm install
npm run typecheck
npm test
```
