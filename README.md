# Button Click & Matrix Multiplication Performance Test

A single HTML page with two JavaScript exercises:

1. A button that changes a message on click
2. A 100 × 100 matrix multiplication, timed with and without Promises

## How to Run

1. Save the code as `index.html`.
2. Open it in a browser.
3. Open Developer Tools (`F12`) and go to the **Console** tab to see the result and execution time.

The page links to `style.css`. This file is optional for the JavaScript to work.

## Part 1: Button Click

| Clicks | Message shown |
|---|---|
| 0 | Your message will appear here. |
| 1 | Welcome Home |
| 2 or more | Clicked Twice |

## Part 2: Matrix Multiplication

- Matrix `a`: 100 × 100, every value is `5`
- Matrix `b`: 100 × 100, every value is `2`
- Result `c`: 100 × 100, every value is `1000` (100 × 5 × 2)
- Timing uses `performance.now()`

The Promise version is active. The version without Promises is commented out. To test it, comment out the Promise version and uncomment the other one.

### Promises Created

| Loop level | Promises |
|---|---|
| Outer (`i`) | 100 |
| Middle (`j`) | 10,000 |
| Inner (`k`) | 1,000,000 |
| **Total** | **1,010,100** |

## Performance Comparison

| Version | Max execution time |
|---|---|
| With Promises | 1057.9 ms |
| Without Promises | 40.5 ms |

### Difference

- **Absolute difference:** 1057.9 − 40.5 = **1017.4 ms**
- **Speed ratio:** the Promise version took about **26.1 times** as long
- **Increase:** about **2512%** more time with Promises
- **Saving:** removing Promises reduced the time by about **96.2%**

## Why Is the Promise Version Slower?

- **No parallel execution:** Promises do not move this work to another thread. The calculation still runs on the main thread.
- **Extra overhead:** over one million Promise objects are created and stored in an array.
- **Waiting on all of them:** `Promise.all()` has to process every one before `.then()` runs.
- **Extra logging:** `console.log("sum", values)` prints an array of 1,010,100 strings inside the timed section. The other version does not do this.

Because of the extra logging, the 1017.4 ms difference is not the cost of Promises alone. For a fairer test, remove that line, or record `end` before any console output in both versions.

## Conclusion

In this test, the version without Promises was much faster. Promises are useful for asynchronous work such as API requests or timers. They do not speed up CPU-heavy calculations. To keep the page responsive during heavy calculations, consider **Web Workers**.

## Possible Improvements

- Declare `k` with `let` (`for (let k = 0; ...)`), as it is currently an implicit global.
- Select the `update` element once, outside the click handler.
- Run each version several times and compare the average, not only the maximum.
