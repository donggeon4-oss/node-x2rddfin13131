document.getElementById("mealBtn").addEventListener("click", async () => {
  const goal = document.getElementById("mealGoal").value;
  const weight = document.getElementById("mealWeight").value;
  const preference = document.getElementById("mealPreference").value;
  const allergies = document.getElementById("mealAllergy").value;

  const res = await fetch("/api/meal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal, weight, preference, allergies })
  });

  const data = await res.json();
  document.getElementById("mealResult").textContent = data.result;
});

document.getElementById("saveMealBtn").addEventListener("click", () => {
  const text = document.getElementById("mealResult").textContent;
  if (!text.trim()) return alert("저장할 식단이 없습니다!");

  const saved = JSON.parse(localStorage.getItem("savedRoutines") || "[]");
  saved.push({ type: "meal", content: text, date: new Date().toLocaleString() });
  localStorage.setItem("savedRoutines", JSON.stringify(saved));

  alert("식단이 저장되었습니다!");
});
