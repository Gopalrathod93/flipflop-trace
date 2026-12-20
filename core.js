"use strict";
function simulate({ clk, data, clear, edge, initial }) {
  if (
    ![clk, data, clear].every(
      (s) => s.length === clk.length && /^[01]{1,32}$/.test(s),
    )
  )
    throw Error("Use 1–32 bits on each line, all the same length.");
  let q = +initial,
    prev = 0;
  return [...clk].map((b, i) => {
    const active = prev !== +b && +b === (edge === "Rising" ? 1 : 0);
    prev = +b;
    const event = clear[i] === "1" ? "clear" : active ? "capture" : "hold";
    if (event === "clear") q = 0;
    else if (active) q = +data[i];
    return { step: i, clk: +b, data: +data[i], clear: +clear[i], q, event };
  });
}
if (typeof module !== "undefined") module.exports = { simulate };
