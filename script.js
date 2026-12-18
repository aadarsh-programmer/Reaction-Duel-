let playerHP = 100;
let bossHP = 100;
let gameState = "idle"; // "idle", "wait", "strike", "gameover"
let waitTimeout = null;
let missTimeout = null;
let greenStartTime = 0;



let secretCode = "";
const targetWord = "secret";

// Define the sequence using exact e.key values
const konamiCode = [
  "ArrowUp", "ArrowUp", 
  "ArrowDown", "ArrowDown", 
  "ArrowLeft", "ArrowRight", 
  "ArrowLeft", "ArrowRight", 
  "b", "a"
];

let keyHistory = [];

window.addEventListener("keydown", (e) => {
  // Normalize single letters to lowercase so CapsLock doesn't break "b" or "a"
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  keyHistory.push(key);

  // Keep only the last N keys matching the Konami Code length
  if (keyHistory.length > konamiCode.length) {
    keyHistory.shift();
  }

  // Check if every key in history matches the Konami Code
  const isMatch = keyHistory.length === konamiCode.length && 
                  keyHistory.every((val, index) => val === konamiCode[index]);

  if (isMatch) {
    unlockEasterEgg();
    keyHistory = []; // Reset so it doesn't accidentally re-trigger
  }
});

function unlockEasterEgg() {
  alert("🎉 You found the hidden secret! +500 Bonus Points!");
  // Add your bonus logic here (e.g., score += 500; or change theme)
}


const box = document.getElementById("arena-box");
const statusText = document.getElementById("status-text");
const startBtn = document.getElementById("start-btn");
const playerHPEl = document.getElementById("player-hp");
const bossHPEl = document.getElementById("boss-hp");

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
