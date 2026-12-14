const L = [
  "def multiplicar_matrices(A, B):",
  "    filas_A = len(A)",
  "    columnas_A = len(A[0])",
  "    columnas_B = len(B[0])",
  "    C = []",
  "    for i in range(filas_A):",
  "        fila = []",
  "        for j in range(columnas_B):",
  "            suma = 0",
  "            for k in range(columnas_A):",
  "                suma = suma + A[i][k] * B[k][j]",
  "            fila.append(suma)",
  "        C.append(fila)",
  "    return C",
  "A = [[2, 1, 0], [3, 4, 1]]",
  "B = [[1, 2], [0, 1], [3, 0]]",
  "resultado = multiplicar_matrices(A, B)",
  'print(f"El producto es: {resultado}")',
];
const G = {
  1: "<code>def</code> crea una función. <code>multiplicar_matrices</code> es el nombre y <code>A</code>, <code>B</code> son los datos que recibe. Aquí solo se <b>define</b>: no se ejecuta hasta que alguien la llama (línea 17).",
  2: "<code>len(A)</code> cuenta cuántas filas tiene A (cuántas listas hay dentro de la lista). Se guarda en <code>filas_A</code>.",
  3: "<code>A[0]</code> es la primera fila de A; <code>len(A[0])</code> cuenta sus elementos, o sea las columnas de A. También es el número de filas de B.",
  4: "<code>len(B[0])</code> cuenta las columnas de B. Será el número de columnas de C.",
  5: "Crea la lista vacía <code>C</code>, donde se irán guardando las filas del resultado.",
  6: "Ciclo externo: <code>i</code> recorre las filas de A (0, 1, ...). Cada vez que <code>i</code> cambia, se calcula una fila completa de C.",
  7: "Crea una lista vacía <code>fila</code> para guardar los elementos de la fila de C que se está calculando.",
  8: "Ciclo del medio: <code>j</code> recorre las columnas de B. Cada valor de <code>j</code> produce un elemento de la fila.",
  9: "Reinicia el acumulador <code>suma</code> en 0. Si no se reiniciara, se mezclaría con el elemento anterior.",
  10: "Ciclo interno: <code>k</code> recorre los elementos de la fila <code>i</code> de A y de la columna <code>j</code> de B a la vez.",
  11: "Línea clave: multiplica <code>A[i][k]</code> por <code>B[k][j]</code> y suma el producto a lo que ya había en <code>suma</code>.",
  12: "Terminó el ciclo de <code>k</code>: <code>suma</code> ya es un elemento completo de C. <code>append</code> lo agrega al final de <code>fila</code>.",
  13: "Terminó el ciclo de <code>j</code>: la fila está completa. Se agrega como una fila nueva a <code>C</code>.",
  14: "Termina la función y devuelve la matriz <code>C</code> a quien la llamó.",
  15: "Crea la matriz A como lista de listas: cada lista interna es una fila.",
  16: "Crea la matriz B (3 filas y 2 columnas).",
  17: "Llama a la función con A y B. Python salta a la línea 2, y cuando la función termina, el valor devuelto se guarda en <code>resultado</code>.",
  18: "<code>print</code> muestra texto en pantalla. La <code>f</code> permite insertar el valor de <code>resultado</code> dentro de las llaves.",
};
const A = [
    [2, 1, 0],
    [3, 4, 1],
  ],
  B = [
    [1, 2],
    [0, 1],
    [3, 0],
  ];
const fmt = (v) => JSON.stringify(v).replace(/,/g, ", ");
const T = [],
  s = {};
let outTxt = "";
function P(line, note, ch) {
  T.push({
    line,
    note,
    ch: ch || [],
    s: JSON.parse(JSON.stringify(s)),
    out: outTxt,
  });
}
P(
  1,
  "Python lee la definición y la guarda. Todavía no la ejecuta; la salta y continúa en la línea 15.",
);
s.A = A;
P(15, "A queda creada: 2 filas y 3 columnas.", ["A"]);
s.B = B;
P(16, "B queda creada: 3 filas y 2 columnas.", ["B"]);
P(17, "Se llama a la función: Python salta a la línea 2 con A y B.");
s.filas_A = 2;
P(2, "A tiene 2 filas, entonces filas_A = 2.", ["filas_A"]);
s.columnas_A = 3;
P(3, "A[0] = [2, 1, 0] tiene 3 elementos, entonces columnas_A = 3.", [
  "columnas_A",
]);
s.columnas_B = 2;
P(4, "B[0] = [1, 2] tiene 2 elementos, entonces columnas_B = 2.", [
  "columnas_B",
]);
s.C = [];
P(5, "C = [] (todavía vacía).", ["C"]);
for (let i = 0; i < 2; i++) {
  s.i = i;
  P(
    6,
    `i = ${i}: se va a calcular la fila ${i} de C, usando la fila ${i} de A.`,
    ["i"],
  );
  s.fila = [];
  s._fi = i;
  P(7, "fila = [] (vacía).", ["fila"]);
  for (let j = 0; j < 2; j++) {
    s.j = j;
    P(8, `j = ${j}: se usará la columna ${j} de B.`, ["j"]);
    s.suma = 0;
    P(9, `suma = 0 para empezar el elemento C[${i}][${j}].`, ["suma"]);
    for (let k = 0; k < 3; k++) {
      s.k = k;
      P(
        10,
        `k = ${k}: se toma el elemento ${k} de la fila ${i} de A y el elemento ${k} de la columna ${j} de B.`,
        ["k"],
      );
      const o = s.suma,
        a = A[i][k],
        b = B[k][j];
      s.suma = o + a * b;
      P(
        11,
        `suma = ${o} + A[${i}][${k}] × B[${k}][${j}] = ${o} + ${a} × ${b} = ${s.suma}`,
        ["suma"],
      );
    }
    s.fila.push(s.suma);
    P(12, `Se agrega ${s.suma} a fila, que queda ${fmt(s.fila)}.`, ["fila"]);
  }
  s.C.push([...s.fila]);
  P(13, `La fila ${i} está completa. Ahora C = ${fmt(s.C)}.`, ["C"]);
}
P(14, `return C: la función termina y devuelve ${fmt(s.C)}.`);
s.resultado = JSON.parse(JSON.stringify(s.C));
P(17, `El valor devuelto se guarda en resultado = ${fmt(s.resultado)}.`, [
  "resultado",
]);
outTxt = "El producto es: " + fmt(s.resultado);
P(18, "Se muestra en pantalla el texto con el valor de resultado.");

let idx = 0,
  sel = 0,
  timer = null;
const $ = (id) => document.getElementById(id);
$("code").innerHTML = L.map(
  (t, i) =>
    `<div class="ln" tabindex="0" role="listitem" data-l="${i + 1}"><i>${i + 1}</i><span></span></div>`,
).join("");
document.querySelectorAll(".ln").forEach((d, i) => {
  d.lastChild.textContent = L[i];
  const go = () => {
    sel = i + 1;
    let n = T.findIndex((t, x) => x > idx && t.line === sel);
    if (n < 0) n = T.findIndex((t) => t.line === sel);
    idx = n;
    draw();
  };
  d.onclick = go;
  d.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go();
    }
  };
});
function mx(name, M, cls) {
  return (
    `<div class="mx"><b>${name}</b><div class="g" style="grid-template-columns:repeat(${M[0].length},auto)">` +
    M.map((r, i) =>
      r.map((v, j) => `<div class="c ${cls(i, j)}">${v}</div>`).join(""),
    ).join("") +
    `</div></div>`
  );
}
function draw() {
  const t = T[idx],
    st = t.s;
  sel = sel || t.line;
  document.querySelectorAll(".ln").forEach((d) => {
    const n = +d.dataset.l;
    d.classList.toggle("on", n === t.line);
    d.classList.toggle("sel", n === sel);
  });
  $("gt").textContent = "Qué hace la línea " + sel;
  $("gen").innerHTML = G[sel];
  $("nt").textContent = `Qué pasa en este paso (línea ${t.line})`;
  $("note").textContent = t.note;
  if (sel !== t.line) {
    $("gen").innerHTML +=
      `<br><i>Esta línea no es la que se ejecuta ahora; pulsa Siguiente para continuar.</i>`;
  }
  $("prog").textContent = `Paso ${idx + 1} de ${T.length}`;
  const names = [
    "filas_A",
    "columnas_A",
    "columnas_B",
    "i",
    "j",
    "k",
    "suma",
    "fila",
    "C",
    "resultado",
  ];
  $("vars").innerHTML =
    "<tr><th>Variable</th><th>Valor</th></tr>" +
    names
      .map((n) => {
        const v = st[n];
        return `<tr class="${t.ch.includes(n) ? "chg" : ""}"><td class="mono">${n}</td><td class="v">${v === undefined ? "—" : typeof v === "object" ? fmt(v) : v}</td></tr>`;
      })
      .join("");
  const L11 =
    t.line >= 9 && t.line <= 12 && st.i !== undefined && st.j !== undefined;
  const aCls = (r, c) =>
    t.line === 11 && r === st.i && c === st.k
      ? "hot"
      : L11 && r === st.i
        ? "band"
        : "";
  const bCls = (r, c) =>
    t.line === 11 && r === st.k && c === st.j
      ? "hot"
      : L11 && c === st.j
        ? "band"
        : "";
  const cv = (r, c) => {
    if (st.C && r < st.C.length) return [st.C[r][c], ""];
    if (st._fi === r && st.fila) {
      if (c < st.fila.length) return [st.fila[c], ""];
      if (c === st.j && st.suma !== undefined && t.line >= 9 && t.line <= 11)
        return [st.suma, "cur"];
    }
    return ["?", ""];
  };
  const Cg = [0, 1].map((r) => [0, 1].map((c) => cv(r, c)));
  $("mats").innerHTML =
    mx("A (2×3)", A, aCls) +
    mx("B (3×2)", B, bCls) +
    `<div class="mx"><b>C (2×2)</b><div class="g" style="grid-template-columns:repeat(2,auto)">` +
    Cg.map((r) =>
      r.map((x) => `<div class="c ${x[1]}">${x[0]}</div>`).join(""),
    ).join("") +
    `</div></div>`;
  $("out").textContent = t.out;
  $("prev").disabled = idx === 0;
  $("next").disabled = idx === T.length - 1;
}
const step = (d) => {
  idx = Math.min(T.length - 1, Math.max(0, idx + d));
  sel = T[idx].line;
  draw();
};
$("next").onclick = () => {
  stop();
  step(1);
};
$("prev").onclick = () => {
  stop();
  step(-1);
};
$("reset").onclick = () => {
  stop();
  idx = 0;
  sel = T[0].line;
  draw();
};
function stop() {
  if (timer) {
    clearInterval(timer);
    timer = null;
    $("play").textContent = "Reproducir";
  }
}
$("play").onclick = () => {
  if (timer) {
    stop();
    return;
  }
  if (idx >= T.length - 1) idx = 0;
  $("play").textContent = "Pausar";
  timer = setInterval(() => {
    if (idx >= T.length - 1) {
      stop();
      return;
    }
    step(1);
  }, 1100);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    stop();
    step(1);
  }
  if (e.key === "ArrowLeft") {
    stop();
    step(-1);
  }
});
sel = T[0].line;
draw();
