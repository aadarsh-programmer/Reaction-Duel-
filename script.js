let playerHP = 100;
let bossHP = 100;
let gameState = "idle"; // "idle", "wait", "strike", "gameover"
let waitTimeout = null;
let missTimeout = null;
let greenStartTime = 0;

const box = document.querySelector(".box");
const statusText = document.getElementById("status-text");
const startBtn = document.querySelector("button");
const hpSpans = document.querySelectorAll(".hp-row span");
const playerHPEl = hpSpans[0];
const bossHPEl = hpSpans[1];

function updateHPDisplay() {
  playerHPEl.textContent = `You: ${Math.max(0, playerHP)} HP`;
  bossHPEl.textContent = `Boss: ${Math.max(0, bossHP)} HP`;
}

function setBoxState(stateClass, text) {
  box.classList.remove("idle", "wait", "strike");
  box.classList.add(stateClass);
  box.textContent = text;
}

function clearTimers() {
  clearTimeout(waitTimeout);
  clearTimeout(missTimeout);
}

function startRound() {
  if (gameState === "gameover") {
    playerHP = 100;
    bossHP = 100;
    updateHPDisplay();
  }

  clearTimers();
  gameState = "wait";
  startBtn.disabled = true;
  setBoxState("wait", "WAIT FOR GREEN...");
  statusText.textContent = "Hold steady... do not click early!";

  // Random delay between 1.5s and 3.5s
  const randomDelay = Math.floor(Math.random() * 2000) + 1500;

  waitTimeout = setTimeout(() => {
    gameState = "strike";
    greenStartTime = performance.now();
    setBoxState("strike", "STRIKE NOW!");
    statusText.textContent = "Click the box or press Space!";

    // Boss counter-attacks if player takes longer than 1.2s
    missTimeout = setTimeout(() => {
      if (gameState === "strike") {
        handlePlayerDamage(25, "Too slow! The boss struck you for 25 HP.");
      }
    }, 1200);
  }, randomDelay);
}

function handleStrike() {
  if (gameState === "wait") {
    clearTimers();
    handlePlayerDamage(20, "Too early! You tripped and took 20 HP damage.");
  } else if (gameState === "strike") {
    clearTimers();
    const reactionMs = Math.round(performance.now() - greenStartTime);
    const damage = reactionMs < 300 ? 40 : 25;

    bossHP -= damage;
    updateHPDisplay();

    if (bossHP <= 0) {
      endGame(true, `Final blow in ${reactionMs}ms! You defeated the boss!`);
    } else {
      gameState = "idle";
      startBtn.disabled = false;
      startBtn.textContent = "Next Round";
      setBoxState("idle", `HIT! (${reactionMs}ms)`);
      statusText.textContent = `You dealt ${damage} DMG! Click Next Round.`;
    }
  }
}

function handlePlayerDamage(amount, message) {
  playerHP -= amount;
  updateHPDisplay();

  if (playerHP <= 0) {
    endGame(false, "You ran out of HP! Boss wins.");
  } else {
    gameState = "idle";
    startBtn.disabled = false;
    startBtn.textContent = "Next Round";
    setBoxState("idle", `OUCH! -${amount} HP`);
    statusText.textContent = message;
  }
}

function endGame(playerWon, message) {
  gameState = "gameover";
  startBtn.disabled = false;
  startBtn.textContent = "Play Again";
  setBoxState(playerWon ? "strike" : "wait", playerWon ? "VICTORY!" : "DEFEATED");
  statusText.textContent = message;
}

// Event Listeners
startBtn.addEventListener("click", startRound);
box.addEventListener("click", handleStrike);

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (gameState === "wait" || gameState === "strike") {
      handleStrike();
    } else if (!startBtn.disabled) {
      startRound();
    }
  }
});
