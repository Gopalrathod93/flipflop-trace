const assert = require("node:assert/strict");
const test = require("node:test");
const { simulate } = require("./core.js");
test("clear wins and Q holds between edges", () => {
  const input = {
    clk: "01010",
    data: "01111",
    clear: "00010",
    edge: "Rising",
    initial: 0,
  };
  const output = (x) => simulate(x).map((r) => r.q);
  assert.deepEqual(output(input), [0, 1, 1, 0, 0]);
  assert.deepEqual(output({ ...input, edge: "Falling" }), [0, 0, 1, 0, 1]);
});
test("length mismatch", () =>
  assert.throws(() => simulate({ clk: "01", data: "1", clear: "00" })));
