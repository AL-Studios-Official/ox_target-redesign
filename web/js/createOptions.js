import { fetchNui } from "./fetchNui.js";

const optionsWrapper = document.getElementById("options-wrapper");
const ARROW = '<svg class="option-arrow" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>';

let count = 0;

export function resetOptions() {
  optionsWrapper.innerHTML = "";
  count = 0;
}

function onPointerDown(e) {
  const r = this.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "option-ripple";
  ripple.style.left = `${e.clientX - r.left}px`;
  ripple.style.top = `${e.clientY - r.top}px`;
  this.appendChild(ripple);
  setTimeout(() => ripple.remove(), 560);
}

function onClick() {
  // when nuifocus is disabled after a click, the hover event is never released
  this.style.pointerEvents = "none";
  this.classList.remove("is-picked");
  void this.offsetWidth;
  this.classList.add("is-picked");

  fetchNui("select", [this.targetType, this.targetId, this.zoneId]);
  setTimeout(() => (this.style.pointerEvents = "auto"), 100);
}


export function createOptions(type, data, id, zoneId) {
  if (data.hide) return;

  const option = document.createElement("div");
  option.className = "option-container";
  option.style.setProperty("--i", count++);

  if (data.iconColor) {
    option.classList.add("has-color");
    option.style.setProperty("--ic", data.iconColor);
  }

  option.innerHTML = `<span class="option-icon"><i class="fa-fw ${data.icon || "fa-solid fa-circle-dot"}"></i></span><p class="option-label">${data.label}</p>${ARROW}`;
  option.targetType = type;
  option.targetId = id;
  option.zoneId = zoneId;

  option.addEventListener("pointerdown", onPointerDown);
  option.addEventListener("click", onClick);
  optionsWrapper.appendChild(option);
}
