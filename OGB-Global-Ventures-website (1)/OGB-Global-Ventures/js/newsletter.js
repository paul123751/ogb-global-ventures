function setupNewsletter() {
  const form = document.getElementById("newsletterForm");
  const input = document.getElementById("newsletterEmail");
  const button = form?.querySelector("button");
  const message = document.getElementById("newsletterMessage");

  if (!form || !input || !button) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const email = input.value.trim();

    if (!email) return;

    button.textContent = "Subscribed ✓";
    message.textContent = "Thanks — you're on the list.";
    input.value = "";

    setTimeout(() => {
      button.textContent = "Subscribe";
      message.textContent = "";
    }, 2200);
  });
}
