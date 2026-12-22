# Checks for Statecraft: Oregon

Nothing in this folder is part of the game. `index.html` never loads it, so players never download it.

## Run

```
cd tests
npm install        # once, for the duplicate-key check
node run.js        # every check, about two minutes
node run.js --quick
node run.js audit phone
node run.js --verbose
```

`--quick` plays one seed instead of three. Naming checks runs only those. `--verbose` prints what each check saw, not only its verdict. The runner prints PASS or FAIL for each check, then a total. It exits with code 1 if anything failed.

You need Node and Google Chrome. If Chrome isn't in the usual place, set `CHROME` to its path.

## What each check does

| Check | Passes when |
|---|---|
| crlf | `index.html` has Windows line endings throughout. The patch scripts depend on this. |
| load | the page loads in Chrome with no uncaught errors |
| dupkeys | no object literal names the same key twice |
| audit | every law, stage, effect and cross-reference is sound, and all pages render without errors |
| situation-pages | every crisis and bright spot page has one ending box, with its ways out inside it |
| crisis-loops | no crisis pushes the measure that ends it in the direction that keeps it running |
| ballot-groups | on every ballot measure, the voter groups' support averages out to the headline poll |
| approval-reasons | the reasons on every voter group's page add up to the approval it is moving toward |
| forecast | the governor's race forecast agrees with the election it forecasts, a resumed save keeps its history, and emergency taxes show on the budget |
| chamber-results | election night names every flip, tie and supermajority under the seat bar, and the three-fifths line goes when its rule is struck |
| opposition | Campaign HQ has three tabs, a turnout push halves each quarter and counts whole on election day, the challenger is on Your Re-election, and opposition momentum has its gauge, its page and the links to it |
| group-pages | a voter group page shows its ten largest reasons and the rest behind a button, inherited programs show one net figure, Administrative Strain and Overload are two stages of one crisis (older saves included), and no surname is shared by more than two legislators |
| save-slots | the title screen opens with New Game, Load Game and Play Scenario (Load greyed out with nothing saved); Load lists both save slots and an empty slot can be started in; a new game or scenario takes the empty one or asks which to replace, each game autosaves into its own slot, the menu's Title screen saves the game and returns to the title screen, and an older single save becomes slot 1 |
| committees | every chamber has a presiding officer and eight chairs from its majority, the roster shows each post beside the name, a bill a chair holds or buries cannot be called until it is moved, waited out or dealt for, the committees panel under the map passes a gavel (10 loyalty to the new chair, 12 off the old, 2 across each faction, once a quarter), a chair you appointed hears your bills while wavering, the minority cannot pass gavels, in the PR chamber a coalition agreement gives a partner gavels that cost its trust to take back, and a minority government fills only its seat share of the gavels
| scenarios | Play Scenario opens a page of five cards with their drawings, each scenario has its own page (its drawing if it has one, the legislature, where it starts against today's Oregon, and the choice of party and legislature, with Play starting the game from there), Greater Idaho is fixed as a Democrat holding both chambers, each one starts the world it describes, New Game goes back to today's Oregon, the PR scenarios offer no legislature to choose and are described alike, the government is formed before the platform under PR, a pledge agreed in the talks goes on the platform and cannot be dropped or abandoned, the Greater Idaho convoy comes once between the third and sixth quarter, the save slot names the scenario, and a resumed PR game keeps its Senate of 100
| vote-screens | every vote screen describes the law, the change and each stage, and the notes match the stages |
| record-page | Your Record shows its tallies, all 19 measures with trends and the timeline, and the end-of-game share opens |
| share | the share popups draw their cards and their save, copy and social buttons work |
| phone | no screen is wider than a 390px phone |
| play-AUD1, -AUD2, -AUD3 | a bot plays two years on that seed with no errors and no impossible values |

The bot plays badly (see the note on bots), so its results are crash checks, not balance signals.

## How it works

`run.js` copies `index.html` into `tests/out/`, adds the case script from `cases/` before `</body>`, and opens the copy in headless Chrome. The copy is served over a local http server, because the share card can only export a canvas holding the seal image over http. Each case writes its findings into `<textarea id="__dom">`, and the runner reads them from Chrome's DOM dump. The phone case runs inside a 390px iframe, because headless Chrome won't size a window that narrow.

Git ignores `tests/out/` and `node_modules/`.
