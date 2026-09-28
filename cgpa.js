document.getElementById("go").onclick = () => {
  const rows = document.getElementById("rows").value.trim().split("\n").map((l) => l.split(/\s+/).map(Number));
  const credits = rows.reduce((s, [c]) => s + c, 0);
  const points = rows.reduce((s, [c, g]) => s + c * g, 0);
  document.getElementById("out").textContent = (points / credits).toFixed(2);
};
