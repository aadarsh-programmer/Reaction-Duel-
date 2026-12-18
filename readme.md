⚔️ Reaction Duel

A fast-paced, reflex-based boss battle game built with vanilla HTML5, CSS3, and JavaScript. Created for Hack Club Battletown.
🔗 Live Demo: Play Reaction Duel https://aadarsh-programmer.github.io/Reaction-Duel-/

🎮 How to Play

1. Click Start Duel (or press Space) to begin a round.
2. Hold steady while the arena box is Red (WAIT FOR GREEN...). Clicking too early deals 20 HP self-damage!
3. As soon as the box flashes Green (STRIKE NOW!), click the box or press Space before the boss counter-attacks.
4. Damage Scaling:
	• Critical Hit (< 300ms): Deals 40 DMG
	• Standard Hit: Deals 25 DMG
	• Too Slow (> 1.2s): Boss strikes you for 25 DMG
5. Reduce the boss from 100 HP to 0 HP before your own HP runs out.

✨ Features

• Millisecond Reaction Tracking: Uses performance.now() to measure exact strike speed and award critical hits.
• Randomized Boss Timing: Unpredictable wait intervals prevent pattern memorization.
• Keyboard & Mouse Support: Play smoothly with mouse clicks, taps, or the Space bar.
• Zero Dependencies: Built purely with standard web technologies—no external libraries or assets required.

Hidden Secret
Easter Egg: I added a secret Konami Code easter egg to the game! How to trigger it: 1. Open the live game page. 2. Press the following keys in order on your keyboard: Up, Up, Down, Down, Left, Right, Left, Right, B, A. You found the hidden secret! +500 Bonus Points!

🛠️ Tech Stack

• HTML5 — Semantic arena layout
• CSS3 — Flexbox centering, state transitions, and responsive dark UI
• JavaScript (ES6+) — Game state machine, timer management, and DOM updates

🚀 Run Locally

1. Clone this repository:bash
git clone git 
Use code with caution.
2. Open the project folder and launch index.html in any modern web browser.

📸 Preview

(Tip: Add a screenshot or gameplay GIF here before submitting to Battletown!)
markdown
![Reaction Duel Gameplay](screenshot.png)
Use code with caution.

🏆 Built For

• Hack Club Battletown — Tracked with Hackatime.
