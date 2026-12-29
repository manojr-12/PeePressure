# Pee Pressure

A pixel-art game about the most important decision in a crowded restroom. Which urinal do you pick?

Start with a practice round, then take on 45 randomized rounds with three hearts. Early on, leave as much space as you can. Later, the lights go out, people swap places, and a dirty urinal might be your best option.

## Screenshots

![Round 3 on desktop. Four spots are open, with a yellow spill between a sleeper and a DJ.](screenshots/pick-a-urinal.png)

| Lights Out | Final Flush | Scorecard |
| :---: | :---: | :---: |
| ![Round 23 on mobile. Memorize the lineup before the lights go out.](screenshots/lights-out.png) | ![Round 44 on mobile. Pick two spots as one neighbor leaves and another arrives.](screenshots/final-flush.png) | ![Campaign complete with 9,835 points and a shareable scorecard.](screenshots/scorecard.png) |

## Play locally

Open [index.html](index.html) in a browser, or run a local server from the project directory with Python 3.

```sh
git clone https://github.com/manojr-12/PeePressure.git
cd PeePressure
python3 -m http.server 8000 --bind 127.0.0.1
```

- [Play the campaign](http://127.0.0.1:8000/)
- [Open test mode](http://127.0.0.1:8000/?test=1) to jump to any round, retry a layout, or turn off the answer timer. Test scores stay separate from your personal best.

The game runs in the browser with no build step or packages to install.

## Controls

- Tap or click a spot, or press its number from **1** to **8**.
- In buddy rounds, pick two spots. Tap your first choice again to undo it.
- Use **?** for the current rules and the speaker button to toggle sound.

A miss or timeout costs one heart. Clear a five-round stage without a miss to recover a heart. Lose all three and your next run starts at round one. At the end of a run, save your scorecard as a PNG or share your score on X.

## Tests

Run both checks from the project root with Node.js. They use only built-in modules.

```sh
node tests/campaign.cjs
node tests/test-mode.cjs
```

The campaign check simulates 100 runs and verifies answers, lives, and restarts. The test-mode check exercises all 45 rounds with and without the answer timer.

## Project files

The game logic, artwork, styles, and sound are bundled in [index.html](index.html). Keep [jersey.ttf](jersey.ttf) alongside it. The font is distributed under the [SIL Open Font License 1.1](OFL.txt).
