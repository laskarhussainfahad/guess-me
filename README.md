<p align="center">
  <img src="docs/banner.png" alt="Guess Me: Inky the bookworm next to the title. Read the clue. Guess the word. Make Inky happy." width="100%">
</p>

<p align="center"><i>Limited questions. Unlimited thinking.</i></p>

<p align="center">
  <a href="https://guess-me-phi.vercel.app/"><b>Play it live</b></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#how-to-play">How to play</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#run-it-on-your-computer">Run it locally</a>
</p>

---

**Guess Me** is a little word game. You get a clue, you guess the word, and **Inky the bookworm** reacts to every answer. It's made with plain HTML, CSS and JavaScript: no frameworks, no build step, nothing to install.

<p align="center">
  <img src="docs/screenshots/start.png" alt="The game: Inky's speech bubble on the left, the clue card with letter tiles on the right" width="85%">
</p>

## Meet Inky

Inky lives next to the clue card and talks to you in a speech bubble. He's drawn in code (SVG) and animated with CSS.

| You get it right | You get it wrong | You ask for a hint |
|:---:|:---:|:---:|
| <img src="docs/screenshots/correct.png" alt="Inky jumps with a big smile while confetti flies" width="100%"> | <img src="docs/screenshots/wrong.png" alt="Inky frowns with a sweat drop and says the guess has the wrong number of letters" width="100%"> | <img src="docs/screenshots/hint.png" alt="A light bulb pops up over Inky and a hinted letter appears in the tiles" width="100%"> |
| He jumps for joy, confetti flies and you get **+10 points** | He shakes his head and tells you what was off, like *"That's 7 letters. I need 5."* | A light bulb pops up and one letter appears in the tiles, for **5 points** |

## How to play

1. Pick a level: **Easy**, **Medium** or **Hard**.
2. Read the clue. The letter tiles show how long the word is.
3. Type your guess and press **Check**.
4. Stuck? **Get a hint** to reveal one letter.
5. Get through all 20 words, then play a fresh, reshuffled set.

Every 5 words the stage gets harder: Hard goes from *Hard* to *Expert*, *Severe* and finally *Extreme*.

## What's inside

- **60 words** across three levels, 20 each, shuffled every time you play
- **Letter tiles** that fill in as you type and keep the letters you got from hints
- **Progress dots** for the 20 words in a set
- **Works on phones**: Inky and his speech bubble sit side by side above the card
- **Friendly to everyone**: works with just a keyboard, the speech bubble is read out by screen readers, and the animations calm down if your device asks for reduced motion

<p align="center">
  <img src="docs/screenshots/phone.png" alt="Guess Me on a phone" width="280">
</p>

## Run it on your computer

Clone the repo and open `index.html` in any browser. That's it.

```bash
git clone https://github.com/laskarhussainfahad/guess-me.git
cd guess-me
# open index.html
```

## How it's put together

```
guess-me/
├── index.html    the page, including Inky (an inline SVG)
├── style.css     the notebook look, stickers and all of Inky's animations
├── script.js     the words, scoring, hints and Inky's reactions
├── fonts/        Fredoka and Patrick Hand, bundled so it works offline
├── favicon.svg   Inky's face for the browser tab
└── docs/         the banner and screenshots in this README
```

Inky's moods are CSS classes. When you answer, `script.js` adds `happy`, `sad` or `think` to the SVG, and the stylesheet does the rest: a jump, a head shake or a light bulb.

**Built with:** HTML, CSS (custom properties, grid, keyframe animations) and JavaScript. Fonts are [Fredoka](https://fonts.google.com/specimen/Fredoka) and [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand), both under the SIL Open Font License.

## Ideas for later

- A timer mode
- A high-score table that remembers your best run
- Sound effects for Inky
- More word categories

---

<p align="center">Made by <a href="https://github.com/laskarhussainfahad">Fahad</a>. If Inky made you smile, leave a star.</p>
