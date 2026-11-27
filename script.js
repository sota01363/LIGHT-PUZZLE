let lights = [];
let buttons = [];

let lightCount = 5;
let maxCount = 20;
let count = 0;
let gameEnded = false;

let effects = [];

// ゲーム開始
document.getElementById("startButton")
  .addEventListener("click", startGame);

function startGame() {

  const values = document.getElementById("difficulty")
    .value.split(",");

  lightCount = Number(values[0]);
  maxCount = Number(values[1]);

  count = 0;
  gameEnded = false;

  document.getElementById("startScreen")
    .classList.add("hidden");

  document.getElementById("gameScreen")
    .classList.remove("hidden");

  document.getElementById("level").innerText =
    "ライト：" + lightCount + "個";

  createLights();
  createButtons();
  scrambleLights();

  updateMessage();
}

const difficultyIcons = {
  5: "🐤",
  10: "🥔",
  20: "👹"
};

// ライトを作る
function createLights() {

  const area = document.getElementById("lights");
  area.innerHTML = "";

  lights = [];

  for (let i = 0; i < lightCount; i++) {

    const light = document.createElement("div");

    light.className = "light";
    light.innerText = difficultyIcons[lightCount];

    light.id = "light" + i;

    area.appendChild(light);
    lights.push(light);
  }
}

// ボタンを作る
function createButtons() {

  const area = document.getElementById("buttons");
  area.innerHTML = "";

  buttons = [];
  effects = [];

  for (let i = 0; i < lightCount; i++) {

    const button = document.createElement("button");

    button.className = "gameButton";
    button.innerText = i + 1;

    // ボタンの効果範囲
    const targets = [
      i,
      (i + 1) % lightCount,
      (i + 3) % lightCount
    ];

    effects.push(targets);

    // カーソルを合わせたとき
    button.addEventListener("mouseenter", () => {
      targets.forEach(index => {
        lights[index].classList.add("highlight");
      });
    });

    // カーソルが離れたとき
    button.addEventListener("mouseleave", () => {
      targets.forEach(index => {
        lights[index].classList.remove("highlight");
      });
    });

    button.addEventListener("click", () => {
      pressButton(i);
    });

    area.appendChild(button);
    buttons.push(button);
  }
}

// ランダムな初期配置
function scrambleLights() {

  lights.forEach(light => {
    light.classList.add("on");
  });

  for (let i = 0; i < lightCount + 5; i++) {

    const random = Math.floor(
      Math.random() * lightCount
    );

    effects[random].forEach(index => {
      lights[index].classList.toggle("on");
    });
  }
}

// 青色ハイライト
function highlightLights(numbers) {

  numbers.forEach(num => {

    const light = lights[num];

    light.classList.add("highlight");

    setTimeout(() => {
      light.classList.remove("highlight");
    }, 1500);
  });
}

// ボタン処理
function pressButton(num) {

  if (gameEnded) return;

  const targets = effects[num];

  highlightLights(targets);

  targets.forEach(index => {
    lights[index].classList.toggle("on");
  });

  count++;

  checkGame();
}

// ゲーム判定
function checkGame() {

  const onCount = lights.filter(light =>
    light.classList.contains("on")
  ).length;

  if (onCount === lightCount) {

    gameEnded = true;

    let stars = count <= 5 ? "⭐⭐⭐" :
    count <= 10 ? "⭐⭐" : "⭐";

    document.getElementById("message").innerText =
      "CLEAR！！🎉 " + stars +
      " " + count + "回でクリア！";

  } else if (count >= maxCount) {

    gameEnded = true;

    document.getElementById("message").innerText =
      "GAME OVER！もう一度挑戦しよう！";

  } else {

    updateMessage();
  }

  if (gameEnded) {
    buttons.forEach(button => {
      button.disabled = true;
    });
  }
}

// 残り回数表示
function updateMessage() {

  const onCount = lights.filter(light =>
    light.classList.contains("on")
  ).length;

  document.getElementById("message").innerText =
    "ON：" + onCount + "/" + lightCount +
    "個　残り：" + (maxCount - count) + "回";
}
