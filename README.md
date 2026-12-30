# Charade

A Bisaya charades game for two groups, with 375 everyday situations to act out. It runs in the browser on any phone, with nothing to install.

**Play: https://tylerbert31.github.io/charade/**

<p>
  <img src="docs/game.png" width="240" alt="A situation ready to act out, with the timer set to one minute" />
  <img src="docs/timer.png" width="240" alt="The timer running with the situation hidden" />
  <img src="docs/how-to-play.png" width="240" alt="The How to play instructions" />
</p>

## How to play

1. Split into two groups. Each round, the group playing picks 1 or 2 actors.
2. Tap **Generate** and let only the actors read the situation.
3. Choose a time, from 15 seconds to 10 minutes, and tap **Start timer**. The situation hides itself. Actors can tap **Show** to check it again.
4. The actors act it out without talking while the rest of the group guesses.
5. Use **+** and **−** to keep score for Group 1 and Group 2.

Situations don't repeat until all of them have been used. Scores stay saved on your device until you reset them.

The game starts on the **Regular** set. Switch to **18+** for 40 cheeky situations meant for adults.

## Sample situations

- Nakatulog sa jeep ug nalapas
- Nanghangyo sa tindera sa merkado
- Nag-videoke ug taas ang score
- Naghiwa og sibuyas ug nakahilak

## Add your own situations

Edit the list in [`src/situations.js`](src/situations.js), or [`src/spicy.js`](src/spicy.js) for the 18+ set. Keep each one short, common and easy to act out.

## Run it locally

You need Node.js 22 or later.

```sh
npm install
npm run dev
```

Built with React and Vite. Every push to `main` deploys to GitHub Pages through GitHub Actions.

### Social preview image

The image shown when the link is shared is `public/og.png` (1200 × 630). Replace the file and push. The build adds a new version to its URL, so apps don't reuse the old cached image.

---

Made by Tyler Bert with Claude.
