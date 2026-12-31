
import { calc } from "./js/engine/bunk.js";
import { updateMeter } from "./meter-ui.js";

const attended = document.getElementById("attended");
const total = document.getElementById("total");

const message = document.getElementById("message");
const live = document.getElementById("live-result");

let target = 75;
let animationFrame;

function announce(text) {
  if (live) {
    live.textContent = text;
  }
}

function update() {
  const a = Number(attended.value);
  const t = Number(total.value);

  if (
    !Number.isInteger(a) ||
    !Number.isInteger(t) ||
    t <= 0 ||
    a < 0 ||
    a > t
  ) {
    message.textContent =
      "Please enter valid attendance values.";
    announce("Please enter valid attendance values.");
    return;
  }

  message.textContent = "";

  const result = calc(a, t, target);
  updateMeter(result);

  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
  }

  animationFrame = requestAnimationFrame(() => {
    announce(
      `Attendance ${result.percent} percent. Safe skips ${result.skips}.`
    );
  });
}

attended.addEventListener("input", update);
total.addEventListener("input", update);

document.querySelectorAll("[data-target]").forEach(button => {
  button.addEventListener("click", () => {
    target = Number(button.dataset.target);
    update();
  });
});

document.getElementById("plus").addEventListener("click", () => {
  attended.value = Number(attended.value) + 1;
  update();
});

document.getElementById("minus").addEventListener("click", () => {
  attended.value = Math.max(0, Number(attended.value) - 1);
  update();
});

document.getElementById("sample").addEventListener("click", () => {
  attended.value = 33;
  total.value = 40;
  target = 75;
  update();
});

document.getElementById("reset").addEventListener("click", () => {
  attended.value = 0;
  total.value = 0;
  update();
});

update();
