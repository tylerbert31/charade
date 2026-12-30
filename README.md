# Charade

A Bisaya charades game for two groups, with 165 everyday situations to act out. It runs in the browser on any phone, with nothing to install.

**Play: https://tylerbert31.github.io/charade/**

## How to play

1. Split into two groups. Each round, the group playing picks 1 or 2 actors.
2. Tap **Generate** and let only the actors read the situation.
3. Choose a time, from 15 seconds to 10 minutes, and tap **Start timer**. The situation hides itself. Actors can tap **Show** to check it again.
4. The actors act it out without talking while the rest of the group guesses.
5. Use **+** and **−** to keep score for Group 1 and Group 2.

Situations don't repeat until all of them have been used. Scores stay saved on your device until you reset them.

## Sample situations

- Nakatulog sa jeep ug nalapas
- Nanghangyo sa tindera sa merkado
- Nag-videoke ug taas ang score
- Naghiwa og sibuyas ug nakahilak

## Add your own situations

Edit the list in [`src/situations.js`](src/situations.js). Keep each one short, common and easy to act out.

## Run it locally

You need Node.js 22 or later.

```sh
npm install
npm run dev
```

Built with React and Vite. Every push to `main` deploys to GitHub Pages through GitHub Actions.
