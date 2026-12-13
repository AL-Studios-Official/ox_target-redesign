import { createOptions, resetOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const body = document.body;
const eye = document.getElementById("eye");

let clearTimer = 0;
let offTimer = 0;

// Animate the list out before clearing it
function hideOptions(instant) {
  clearTimeout(clearTimer);
  optionsWrapper.classList.remove("visible");
  if (instant) optionsWrapper.innerHTML = "";
  else clearTimer = setTimeout(() => (optionsWrapper.innerHTML = ""), 220);
}

function setHover(on) {
  if (on && eye.classList.contains("eye-hover")) return;
  eye.classList.toggle("eye-hover", on);
}

window.addEventListener("message", (event) => {
  switch (event.data.event) {
    case "visible": {
      clearTimeout(offTimer);
      setHover(false);
      if (event.data.state) {
        hideOptions(true);
        body.classList.remove("is-off");
        body.classList.add("is-on");
        body.style.visibility = "visible";
        return;
      }
      // Animate the eye and options out before hiding the page
      hideOptions(false);
      body.classList.remove("is-on");
      body.classList.add("is-off");
      offTimer = setTimeout(() => {
        body.style.visibility = "hidden";
        body.classList.remove("is-off");
      }, 220);
      return;
    }

    case "leftTarget": {
      hideOptions(false);
      return setHover(false);
    }

    case "setTarget": {
      clearTimeout(clearTimer);
      resetOptions();
      setHover(true);

      if (event.data.options) {
        for (const type in event.data.options) {
          event.data.options[type].forEach((data, id) => {
            createOptions(type, data, id + 1);
          });
        }
      }

      if (event.data.zones) {
        for (let i = 0; i < event.data.zones.length; i++) {
          event.data.zones[i].forEach((data, id) => {
            createOptions("zones", data, id + 1, i + 1);
          });
        }
      }

      if (optionsWrapper.querySelector(".option-container")) {
        optionsWrapper.classList.add("visible");
      } else {
        hideOptions(true);
      }
    }
  }
});
