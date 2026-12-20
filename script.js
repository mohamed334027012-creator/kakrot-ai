const questionInput = document.getElementById("question");

function askAI() {
  const question = questionInput.value.trim();

  if (!question) {
    alert("اكتب سؤالك أولاً");
    return;
  }

  alert("تم استلام سؤالك: " + question + "\nسيتم توصيل محرك الذكاء الاصطناعي في الخطوة القادمة.");
}
