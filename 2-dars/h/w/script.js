const words = [
    { word: "apple", hint: "Meva nomi (olma)" },
    { word: "browser", hint: "Internetga kirish dasturi" },
    { word: "keyboard", hint: "Matn yozish uchun tugmalar jamlanmasi (klaviatura)" },
    { word: "mountain", hint: "Yerdan baland ko'tarilgan tabiiy tepalik (tog')" },
    { word: "library", hint: "Kitoblar saqlanadigan va o'qiladigan joy (kutubxona)" },
    { word: "camera", hint: "Rasm va video olish qurilmasi" }
    ];

  const wordsEl = document.getElementById("words");
  const timerEl = document.getElementById("timer");
  const inputEl = document.getElementById("answerInput");
  const btnEl = document.getElementById("submitBtn");
  const btnAgain=document.getElementById("btnAgain")

  let i = 0;
  let score = 0;
  let timeLeft;
  let timerId;

  function showQuestion() {
  if (i === words.length) {
    clearInterval(timerId);
    document.body.innerHTML = `<h2>O'yin tugadi! Natija: ${score}/${words.length}</h2>`;
    return;
  }

  wordsEl.textContent = words[i].hint;
  inputEl.value = "";
  inputEl.focus();

  timeLeft = 8;
  timerEl.textContent = timeLeft;

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft === 0) {
      i++;
      showQuestion();
    }
  }, 1000);
}

btnEl.addEventListener("click", () => {
  const answer = inputEl.value.trim();
  if (answer.toLowerCase() === words[i].word.toLowerCase()) {
    score++;
  }
  i++;
  showQuestion();
});
showQuestion();