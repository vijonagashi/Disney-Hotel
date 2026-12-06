const reserveButtons = document.querySelectorAll(".reserve-btn");

let savedRoom = null;

reserveButtons.forEach(function (button) {

  const defaultText = button.textContent.trim();

  button.addEventListener("click", function () {

    const msg = button.parentElement.querySelector(".saved-msg");
    const roomName = button.dataset.room;

    if (savedRoom === button) {

      savedRoom = null;
      msg.textContent = "";
      button.textContent = defaultText;

      reserveButtons.forEach(function (btn) {
        btn.disabled = false;
      });

    } else {

      savedRoom = button;
      msg.textContent = roomName + " saved!";
      button.textContent = "Unsave";

      reserveButtons.forEach(function (btn) {
        if (btn !== button) {
          btn.disabled = true;
        }
      });

    }

  });

});
