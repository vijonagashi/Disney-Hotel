const reserveButtons = document.querySelectorAll(".reserve-btn");
let savedRoom = null;

reserveButtons.forEach(function (button) {
  const defaultText = button.textContent;

  button.addEventListener("click", function () {
    const msg = button.parentElement.querySelector(".saved-msg");
    const roomName = button.dataset.room;
    if (!msg) return;

    if (savedRoom === button) {
      savedRoom = null;
      msg.textContent = "";
      button.textContent = defaultText;

      reserveButtons.forEach(function (btn) {
        btn.disabled = false;
        btn.style.opacity = "1";
        btn.style.cursor = "pointer";
      });
      return;
    }

    savedRoom = button;
    msg.textContent = roomName + " saved!";
    button.textContent = "Unsave";

    reserveButtons.forEach(function (otherBtn) {
      if (otherBtn !== button) {
        otherBtn.disabled = true;
        otherBtn.style.opacity = "0.5";
        otherBtn.style.cursor = "not-allowed";
      }
    });
  });
});