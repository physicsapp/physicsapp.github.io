# Where things are in Phytos Physics

Find what you see in the app, open the file next to it, and search that file for the name.
Every file in `js/` also says at the top what it does.

## Words, questions and numbers

| What you see | File |
|---|---|
| Section summaries, "Watch out" notes, review questions, drills, graph questions | `notes/chNN.txt` (Physics 2: `notes2/`) |
| Questions per review, right answers per flower, daily limit, class dates on or off | `settings.txt` |
| Physics 2 shown or hidden | `settings.txt` (`Physics 2: on` or `off`) |
| The class date on a section page | `schedule.txt` |
| Worked examples and book figures on the study pages | `book/chNN.json` (Physics 2: `book2/`), pictures in `img/` |
| The whole book reader's text and pictures | `read/chNN/` |

To see where a picture in `img/` is used, search the `book/` files for its file name.

## Toys and minigames

Each chapter has one file with everything about its toy.

| Ch | Toy | File | Toy drawing | Minigame animation | Minigame questions |
|---|---|---|---|---|---|
| 1 | Mars probe | `js/toys/ch01-mars-probe.js` | `probeToy` | `probeAnimation` | `probeQuestions` |
| 2 | Sailboat | `js/toys/ch02-sailboat.js` | `sailToy` | `sailAnimation` | `sailQuestions` |
| 3 | Rocket | `js/toys/ch03-rocket.js` | `rocketToy` | `rocketAnimation` | `rocketQuestions` |
| 4 | Catapult | `js/toys/ch04-catapult.js` | `catapultToy` | `catapultAnimation` | `catapultQuestions` |
| 5 | Elevator | `js/toys/ch05-elevator.js` | `elevatorToy` | `elevatorAnimation` | `elevatorQuestions` |
| 6 | Race car | `js/toys/ch06-race-car.js` | `raceToy` | `raceAnimation` | `raceQuestions` |
| 7 | Curling set | `js/toys/ch07-curling.js` | `curlingToy` | `curlingAnimation` | `curlingQuestions` |
| 8 | Roller coaster | `js/toys/ch08-roller-coaster.js` | `coasterToy` | `coasterAnimation` | `coasterQuestions` |
| 9 | Pool table | `js/toys/ch09-pool-table.js` | `poolToy` | `poolAnimation` | `poolQuestions` |
| 10 | Ferris wheel | `js/toys/ch10-ferris-wheel.js` | `ferrisToy` | `ferrisAnimation` | `ferrisQuestions` |
| 11 | Merry go round | `js/toys/ch11-merry-go-round.js` | `merryToy` | `merryAnimation` | `merryQuestions` |
| 12 | Book stack | `js/toys/ch12-books.js` | `booksToy` | `booksAnimation` | `booksQuestions` |
| 13 | Space center | `js/toys/ch13-space-center.js` | `spaceToy` | `spaceAnimation` | `spaceQuestions` |
| 14 | Backyard | `js/toys/ch14-backyard.js` | `backyardToy` | `backyardAnimation` | `backyardQuestions` |
| 15 | Car | `js/toys/ch15-car.js` | `carToy` | `carAnimation` | `carQuestions` |

Inside each file the names follow the same pattern. For the Ferris wheel: `ferrisToy` is the drawing, `ferrisQuestions`
the questions and feedback, `ferrisPhysics` the simulation, `ferrisTolerance` how close counts as right, and
`ferrisAnimation` what plays on screen.

The pictures inside the minigame are in the same file too. Names that end in `SceneArt` hold the drawings, like `catapultSceneArt`, and
names that end in `Scene` put them together, like `catapultScene`. What moves is in the animation. (Chapter 12 names its parts its own way.)
How long the catapult's stone flies on screen is `catapultFlightMs`, and the curling stone `curlingMs`. For the other minigames it's the `ms` line near
the end of the file.

Chapter 12 also has free stacking, which opens after its three questions: `booksFree`. The list of books, with their sizes and
masses, is `BOOKS_SHELF`.

The page around every minigame (question, choices, launch button) is `renderGame` in `js/toys/shared.js`.
The "New part" popup is `partPopup` in the same file.

## Other drawings

| What you see | File | Search for |
|---|---|---|
| The drawing at the top of a chapter page | `js/drawings/title-drawings.js` | `Chapter 7` and so on |
| Each kind of flower, open and as a bud | `js/drawings/flowers.js` | its name, like `sunflower` |
| Which flower a section grows | `js/drawings/plants.js` | `flowerFor` |
| A plant in a pot, seed to bloom | `js/drawings/plants.js` | `plantSVG` |
| Growth stage names (Sprout, Leafy, Budding) | `js/drawings/plants.js` | `stageName` |
| The small plants, grass, signs and fence in the whole garden | `js/drawings/plants.js` | `miniPlant`, `grassSVG`, `signArt`, `fenceArt` |
| The pen and color look of the redrawn pictures | `js/drawings/sketch.js` | `line`, `fill`, `shape`, `missing`, `rod`, `puff`, `corners`, `number` |
| What the minigame scenes share: words, arrows, graphs, moving parts, people, clouds, trees, signs, the speed trap | `js/drawings/scene.js` | `openScene`, `sceneText`, `sceneArrow`, `sceneGraph`, `props` |
| Graphs inside review questions | `js/drawings/question-graphs.js` | `graphSVG` |

## Pages

| What you see | File | Search for |
|---|---|---|
| Chapter list, and the "Use Phytos Physics with no signal" card | `js/pages/chapter-list.js` | `renderMenu`, `installCard` |
| One chapter's front page | `js/pages/chapter.js` | `renderLearn` |
| One section's study page | `js/pages/section.js` | `renderSection` |
| Equations tab and the flip cards | `js/pages/equations.js` | `renderEqPicker`, `renderEquations`, `flipCard` |
| Calculator | `js/pages/calculator.js` | `renderCalc` |
| Review tab, every chapter's garden in one field | `js/pages/whole-garden.js` | `renderReviewPicker`, `fieldSection` |
| One chapter's garden | `js/pages/garden.js` | `renderGarden` |
| A review question, the feedback, the summary at the end | `js/pages/review.js` | `renderSession`, `feedback`, `renderSummary` |
| The whole book | `js/pages/book-reader.js` | `renderRead` |
| About page, with all the book credits | `js/pages/about.js` | `renderAbout` |
| The small "Access for free at" line under pages with book content | `js/core/chapters.js` | `bookLine` |
| Row of chapter buttons | `js/pages/chapter-pickers.js` | `chSwitch` |

## Colors and layout

All in `style.css`. The colors are near the top: search for `--paper`. The first place it's set is light mode
and the next two are dark mode, so change a color in all three. Colors that start
with `art` are for the pictures: the title drawings, the plants, the toys and the minigames.

## Behind the scenes

| What it does | File |
|---|---|
| Which toy each chapter uses, and the chapter names | `js/core/chapters.js` (search `CHAPTER_EXTRAS`) |
| Turns your notes files into questions | `js/core/notes-reader.js` |
| Reads `settings.txt` and `schedule.txt` | `js/core/settings-and-dates.js` |
| How plants grow and which question comes next | `js/core/progress.js` |
| Backup codes | `js/core/backup-codes.js` |
| What loads first when the app opens | `index.html` (search `APP_FILES` and `CODE`) |
| Loads a chapter's files | `js/core/load-chapters.js` |
| How the app opens fast and works with no signal: the copy of the app kept on the phone | `sw.js` (its top explains how it all fits together) |
| The "new version is ready" bar, and edits showing up in an open app | `js/core/updates.js` |
| Saving every chapter in the background | `js/core/offline.js` |
| The database on the phone with the saved chapters, pictures and book | `js/core/saved-files.js` |
| Math display, rounding, other small tools | `js/core/helpers.js` |
| Which web address opens which page, and starting the app | `js/core/router.js` |
| Swiping to the next or previous chapter, section, equation sheet or garden | `js/core/swipe.js` |

**After changing anything in `js/` or `style.css`, change `APP_VERSION` in `index.html`** so phones pick it up.
After changing `sw.js`, change `SW_VERSION` at its top.

Leave the three marks in `index.html` where they are: `/*saved*/null/*saved*/`, `<!--saved:style-->` and `<!--saved:code-->`. The
phone's saved copy of the app is put together there. Without them the app still works, but it opens slower.
