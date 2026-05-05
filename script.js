const template = document.querySelector("#error-template");
const desktop = document.querySelector(".desktop");
const clock = document.querySelector("#clock");
const contractButton = document.querySelector(".contract-button");

const messages = [
  {
    title: "404_funds.exe",
    body: "The wallet you are looking for may have been moved, jeeted, or is temporarily unavailable.",
  },
  {
    title: "portfolio.dll",
    body: "This operation failed because the selected funds could not be found.",
  },
  {
    title: "degen_protocol.sys",
    body: "A fatal exception 404 has occurred. Bags may be missing.",
  },
  {
    title: "takeprofit.wizard",
    body: "Windows could not locate profit. Please check the chart and try again.",
  },
  {
    title: "wallet recovery",
    body: "No funds detected. Did you mean: cope?",
  },
];

let z = 20;

const dogOrbitPositions = [
  { left: 31, top: 36 },
  { left: 68, top: 35 },
  { left: 24, top: 56 },
  { left: 76, top: 57 },
  { left: 37, top: 70 },
  { left: 63, top: 70 },
  { left: 50, top: 28 },
  { left: 18, top: 43 },
  { left: 82, top: 44 },
];

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnError() {
  const node = template.content.firstElementChild.cloneNode(true);
  const message = messages[Math.floor(Math.random() * messages.length)];
  const title = node.querySelector(".xp-title span");
  const body = node.querySelector(".xp-body p");
  const orbit = dogOrbitPositions[Math.floor(Math.random() * dogOrbitPositions.length)];
  const behindDog = Math.random() < 0.58;

  title.textContent = message.title;
  body.textContent = message.body;
  node.style.left = `${orbit.left + randomBetween(-4.5, 4.5)}vw`;
  node.style.top = `${orbit.top + randomBetween(-4, 4)}vh`;
  node.style.zIndex = behindDog ? 1 : z++;
  node.classList.toggle("behind-dog", behindDog);

  const close = node.querySelector(".xp-title button");
  close.addEventListener("click", () => node.remove());
  node.querySelectorAll(".xp-actions button").forEach((button) => {
    button.addEventListener("click", () => {
      node.style.animation = "errorShake 90ms linear 0s 6";
      window.setTimeout(() => {
        if (button.textContent === "OK") node.remove();
      }, 600);
    });
  });

  desktop.appendChild(node);

  const errors = document.querySelectorAll(".xp-error");
  if (errors.length > 18) errors[0].remove();
}

function errorLoop() {
  spawnError();
  window.setTimeout(errorLoop, randomBetween(780, 1750));
}

contractButton?.addEventListener("click", async () => {
  const value = contractButton.dataset.copy || "";
  const label = contractButton.querySelector(".button-label");

  try {
    await navigator.clipboard.writeText(value);
    label.textContent = "copied";
    window.setTimeout(() => {
      label.textContent = "contract";
    }, 900);
  } catch {
    label.textContent = "copy failed";
  }
});

updateClock();
window.setInterval(updateClock, 10000);
window.setTimeout(errorLoop, 900);
for (let i = 0; i < 5; i += 1) {
  window.setTimeout(spawnError, 140 + i * 120);
}
