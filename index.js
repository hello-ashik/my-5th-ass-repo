// <!-- java Script -->
let coins = 100;
const cardBtns = document.getElementsByClassName("card_btn");

for (let cardBtn of cardBtns) {
  cardBtn.addEventListener("click", function () {
    const card = cardBtn.closest(".card");

    const productTitle = card.querySelector("h2").innerText;
    const productNumber = card.querySelector("p.number").innerText;
    const coinCountEl = document.getElementById("coin_count");

    if (coins < 20) {
      alert(" You don’t have enough coins to make a call!");
      return;
    }

    alert(`\Colling ${productTitle} ${productNumber}`);

    coins -= 20;
    coinCountEl.innerText = coins;

    const now = new Date();
    const timeString = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const cardContainer = document.getElementById("cart_container");

    const newCard = document.createElement("div");
    newCard.innerHTML = `
          <div class="bg-gray-50 flex justify-between items-center p-2 mb-2 rounded">
            <div>
              <h2 class="font-medium">${productTitle}</h2>
              <p class-"text-gray-500">${productNumber}</p>
            </div>
            <div class="text-sm text-gray-400">
              ${timeString}
            </div>
          </div>
        `;
    cardContainer.append(newCard);
  });
}

document.getElementById("btn_clear").addEventListener("click", function () {
  const cardContainer = document.getElementById("cart_container");
  cardContainer.innerHTML = "";
});

// LOVE btn
const loveCountEl = document.getElementById("counted");
let loveCount = 0;

const DEFAULT_FILL = "#1f1f1f";
const LOVED_FILL = "#ef4444";

const loveButtons = document.querySelectorAll(".love");

loveButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const svg = btn.querySelector("svg");
    if (!svg) return;
    const setFill = (el, color) => {
      el.setAttribute("fill", color);
      el.querySelectorAll(
        "path, circle, rect, polygon, polyline, ellipse"
      ).forEach((p) => {
        p.setAttribute("fill", color);
      });
    };
    const loved = svg.dataset.loved === "1";
    if (loved) {
      setFill(svg, DEFAULT_FILL);
      svg.dataset.loved = "0";
      loveCount = Math.max(0, loveCount - 1);
    } else {
      setFill(svg, LOVED_FILL);
      svg.dataset.loved = "1";
      loveCount += 1;
    }
    loveCountEl.textContent = loveCount;
  });
});
