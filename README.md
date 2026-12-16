# Simon Says – How to Train Your Dragon Edition

Watch the dragon, axe, fire and helmet light up, then repeat the pattern from memory. Each level adds one random flash. How long can you keep the sequence going?

**[Play in your browser](https://simon-says.apoorvdarshan.com)** · [Watch gameplay on YouTube](https://www.youtube.com/watch?v=A43GjLVSFOc) · [View the source](https://github.com/apoorvdarshan/simon-says)

<img src="https://github.com/user-attachments/assets/f4d83c01-cc6b-4fcf-a840-9ac81e9ef62e" width="300" alt="Simon Says game board with four glowing, dragon-themed buttons">

## How to play

Press **Start** and wait for the flashes to finish. Click or tap the buttons in the same order. Each button has its own sound, so you can follow the tune as well as the lights.

Here's how a round might go:

| Level | Pattern to repeat | Score after clearing it |
| --- | --- | ---: |
| 1 | Dragon | 1 |
| 2 | Dragon → Fire | 2 |
| 3 | Dragon → Fire → Fire | 3 |

The same button can flash twice in a row. If you miss a step, listen for the dragon roar. **Game Over** shows your best score since you opened the page. Press **Start** to try again; reloading clears your best score.

## Run locally

Clone the repository and open [index.html](index.html) in a browser. No build step or package installation is required.

```sh
git clone https://github.com/apoorvdarshan/simon-says.git
cd simon-says
```

To change the pace, look for `levelUp()` in [app.js](app.js). It schedules flashes 500 milliseconds apart. Increasing that interval gives players more time to follow the pattern. [style.css](style.css) controls the board layout and the glow effects.

## Credits

[Apoorv Darshan](https://github.com/apoorvdarshan) built this game for fun and to explore game logic, visual design and sound with HTML, CSS and JavaScript. Feedback and forks are welcome. If you enjoyed playing, consider starring the repository.

[MIT License](LICENSE) · Unofficial fan project inspired by *How to Train Your Dragon*. No affiliation with DreamWorks or the franchise.
