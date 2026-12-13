document.getElementById("safetyForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const names = ["q1", "q2", "q3", "q4"];
  let score = 0;
  let answered = 0;

  for (const name of names) {
    const picked = document.querySelector(`input[name="${name}"]:checked`);
    if (picked) {
      answered += 1;
      score += Number(picked.value);
    }
  }

  const box = document.getElementById("resultBox");
  if (answered < names.length) {
    box.className = "result bad";
    box.textContent = "Ответь на все 4 вопроса, чтобы увидеть итог.";
    return;
  }

  if (score === names.length) {
    box.className = "result ok";
    box.textContent = `Отлично! ${score} из ${names.length} — ты хорошо знаешь базовые правила безопасности.`;
  } else {
    box.className = "result bad";
    box.textContent = `Результат: ${score} из ${names.length}. Перечитай памятки выше и попробуй ещё раз.`;
  }
});
