const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeBtn && welcomeMessage) {
  welcomeBtn.addEventListener("click", () => {
    welcomeMessage.textContent =
      "Thanks for visiting my portfolio! Feel free to explore my projects and get in touch.";
  });
}
