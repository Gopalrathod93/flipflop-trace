"use strict";
const form = document.querySelector("form"),
  view = document.querySelector("#view");
const warning = document.querySelector("#warning");
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function metrics(items) {
  return (
    "<dl>" +
    items
      .map(
        ([label, value]) =>
          `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`,
      )
      .join("") +
    "</dl>"
  );
}
function table(head, rows) {
  return (
    '<div class="scroll"><table><thead><tr>' +
    head.map((s) => "<th>" + esc(s) + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows
      .map(
        (row) =>
          "<tr>" + row.map((s) => "<td>" + esc(s) + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</tbody></table></div>"
  );
}
function diagram(title, body, height = 258) {
  return `<svg role="img" aria-label="${esc(title)}" viewBox="0 0 640 ${height}" style="background:#102433;color:white;font:15px monospace">${body}</svg>`;
}
function save(name, data) {
  const url = URL.createObjectURL(
    new Blob([data], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
let download = null;
function refresh() {
  const out = document.querySelector("#download");
  download = null;
  try {
    const inputs = {};
    for (const field of form.elements) {
      if (!field.name) continue;
      if (!field.validity.valid)
        throw Error(
          field.labels[0].firstChild.textContent.trim() +
            " — " +
            field.validationMessage,
        );
      inputs[field.name] =
        field.type === "number" ? field.valueAsNumber : field.value;
    }
    view.innerHTML = render(inputs);
    warning.textContent = "";
  } catch (error) {
    warning.textContent = error.message;
    view.replaceChildren();
  }
  out.hidden = !download;
  if (download)
    out.textContent = "Save " + download[0].split(".").pop().toUpperCase();
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  refresh();
});
form.addEventListener("reset", () => setTimeout(refresh, 0));
document.querySelector("#download").onclick = () => {
  if (download) save(...download);
};
document.querySelector("#print").onclick = () => window.print();

function render(inputs) {
  const trace = simulate(inputs),
    w = 540 / trace.length;
  let graph = "",
    editor = "";
  for (const [index, key] of ["clk", "data", "clear", "q"].entries()) {
    const y = 59 + index * 59;
    graph += `<text x="12" y="${y - 9}" fill="#ccc">${key.toUpperCase()}</text>`;
    let points = "";
    if (index !== 3)
      editor += "<div><strong>" + key.toUpperCase() + "</strong>";
    for (const row of trace) {
      const x = 80 + row.step * w;
      if (!index)
        graph += `<path stroke="#2c4a59" d="M${x} 10v230"/><text fill="#aac2cc" x="${x + 1}" y="257" font-size="12">${row.step}</text>`;
      points += (row.step ? "V" : "M80 ") + (y - 32 * row[key]) + "h" + w;
      if (index !== 3)
        editor += `<button aria-label="${key} step ${row.step}" aria-pressed="${!!row[key]}" data-bit="${key}-${row.step}">${row[key]}</button>`;
    }
    if (index !== 3) editor += "</div>";
    graph += `<path d="${points}" fill="none" stroke="${index === 3 ? "#ffbf61" : "#83ddce"}" stroke-width="3"/>`;
  }
  download = [
    "logic.csv",
    "step,clk,d,clear,q,event\n" +
      trace.map((r) => Object.values(r).join(",")).join("\n"),
  ];
  return (
    metrics([["Output Q", trace.map((r) => r.q).join("")]]) +
    diagram("Clock, data, clear and output Q by time step", graph, 268) +
    '<div class="editor">' +
    editor +
    "</div>" +
    table(
      ["Step", "Action", "Q"],
      trace.map((r) => [r.step, r.event, r.q]),
    )
  );
}
view.onclick = (e) => {
  if (!e.target.dataset.bit) return;
  const [name, i] = e.target.dataset.bit.split("-"),
    field = form.elements[name];
  let bits = [...field.value];
  bits[i] = bits[i] === "1" ? "0" : "1";
  field.value = bits.join("");
  refresh();
};
refresh();
