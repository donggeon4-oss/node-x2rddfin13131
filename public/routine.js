document.getElementById("generateBtn").addEventListener("click", async () => {
  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;
  const weeks = document.getElementById("weeks").value;

  const equipment = Array.from(
    document.querySelectorAll(".check-group input:checked")
  ).map(e => e.value).join(", ");

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal, level, weeks, equipment })
  });

  const data = await res.json();
  document.getElementById("result").textContent = data.result;
});

document.getElementById("saveRoutineBtn").addEventListener("click", () => {
  const text = document.getElementById("result").textContent;
  if (!text.trim()) return alert("저장할 루틴이 없습니다!");

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");
  saved.push({ type: "routine", content: text, date: new Date().toLocaleString() });
  localStorage.setItem("savedRoutines", JSON.stringify(saved));

  alert("루틴이 저장되었습니다!");
});
