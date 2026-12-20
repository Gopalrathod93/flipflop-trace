# Flip-Flop Trace

Simulate a D flip-flop with an asynchronous clear. Edit clock and data bits to see exactly when Q changes.

**[Download ZIP](https://github.com/Gopalrathod93/flipflop-trace/archive/refs/heads/main.zip)** · Extract the folder and open **`index.html`** in a modern browser. All calculations run locally. No account, server or package install is needed.

## Try the example

Flip the D bit at step 1. Compare the captured Q on rising and falling edges, then set clear high at the same step.

Edit the inputs to recalculate. Use **Reset example** to restore the defaults. Save changes before closing the tab. The export button downloads the current result.

## How it works

Every character is one time step. The clock starts low before step 0. Active-high asynchronous clear wins over capture. A selected edge samples the current D bit. This discrete model ignores setup, hold and propagation delays.

## Development

- `core.js` contains the calculation logic without browser dependencies.
- `app.js` handles input, rendering and export. The page loads both scripts directly.
- Run `node --test test.cjs` with Node.js 20 or newer to check the calculation examples and edge cases.

Built with AI assistance. [Explore the full collection](https://github.com/Gopalrathod93#projects).
