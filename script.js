
const questionInput = document.getElementById("question");

function askAI() {
  const question = questionInput.value.trim();

  if (!question) {
    alert("اكتب سؤالك أولاً");
    return;
  }

  const button = document.querySelector("button");
  button.disabled = true;
  button.textContent = "جاري التفكير...";

  fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: question
    })
  })
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ");
      }

      return data;
    })
    .then((data) => {
      alert(data.answer || "لم يصل رد من الذكاء الاصطناعي");
    })
    .catch((error) => {
      alert("حدث خطأ: " + error.message);
    })
    .finally(() => {
      button.disabled = false;
      button.textContent = "ابدأ المحادثة";
    });
}
