const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

const promptForm = document.querySelector("#prompt-form");
const promptOutput = document.querySelector("#prompt-output");
const copyPromptButton = document.querySelector("#copy-prompt");
const copyStatus = document.querySelector("#copy-status");

promptForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(promptForm);
  const goal = formData.get("goal").trim();
  const context = formData.get("context").trim();
  const format = formData.get("format");

  const parts = [
    `Помоги мне выполнить задачу: ${goal}`,
    context ? `Контекст и ограничения: ${context}` : "",
    `Оформи ответ как: ${format}.`,
    "Если информации недостаточно, сначала задай уточняющие вопросы. Не выдумывай факты и отметь, что нужно проверить.",
  ].filter(Boolean);

  promptOutput.textContent = parts.join("\n\n");
  copyPromptButton.disabled = false;
  copyStatus.textContent = "Готово — перечитайте запрос и при необходимости уточните его.";
});

copyPromptButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptOutput.textContent);
    copyStatus.textContent = "Скопировано в буфер обмена.";
  } catch {
    copyStatus.textContent = "Автокопирование недоступно. Выделите текст запроса и скопируйте вручную.";
  }
});
