# Freebody Physics

A free, open source study app for calculus based introductory physics, built from
[OpenStax University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1).
Each chapter has short summaries, every key equation, the book's worked examples,
a step by step kinematics solver, and quick review sessions built for a phone: about
8 items, a few minutes, no paper or calculator. Right answers grow a private garden,
one plant per section, and a fully bloomed garden unlocks a rocket launch pad where
students predict a flight with real kinematics. Nothing is behind a paywall.

The app opens on a chapter list. All 15 chapters of Physics 1 are built, plus a first Physics 2
chapter (Chapter 5). Physics 2 is hidden for now: `Physics 2: off` in `settings.txt` keeps it out of the app without deleting
anything, and `Physics 2: on` brings it back.
Each chapter has its own address, like `https://physicsapp.github.io/#ch3`, and its own garden.

**Looking for the code behind something you see in the app? Open [WHERE_THINGS_ARE.md](WHERE_THINGS_ARE.md).**

## What's in this folder

| Path | What it is | Do you edit it? |
|---|---|---|
| `notes/chNN.txt` | Your summaries and review items, one file per chapter | **Yes, this is the one** |
| `settings.txt` | Questions per review, right answers to grow a flower, daily limit, class dates on or off, Physics 2 on or off | **Yes** |
| `schedule.txt` | The class date for each section | **Yes** |
| `book/chNN.json` | Content taken from the OpenStax book by the extraction script | No, regenerate it with the script |
| `img/` | Figures from the book, resized | No |
| `js/toys/` | Each chapter's toy and minigame, one file per chapter | To change a toy or minigame |
| `js/pages/` | One file per page of the app: garden, review, calculator, and so on | To change a page |
| `js/drawings/` | Plants, chapter title drawings, graphs inside questions | To change those drawings |
| `js/core/` | Behind the scenes: loading, saving progress, reading your notes | Rarely |
| `style.css` | Colors, fonts, spacing | To change how everything looks |
| `index.html` | The outer frame, the list of files above, and the version number | Change `APP_VERSION` when you change `js/` or `style.css` |
| `tools/` | Scripts that read the OpenStax source files and build `book/chNN.json` | Only to add chapters |
| `read/` | The whole book (Volume 1, all 17 chapters with end of chapter problems) for the book reader, made by `tools/fulltext.py` | No, regenerate it with the script |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and Home Screen install | Rarely |
| `vendor/mathjax/`, `fonts/` | MathJax 3.2.2 and the fonts, kept on the site so the app works offline | No |

## Editing your content

Everything you'd want to change as a teacher is in the `notes` folder, one file per chapter, like `notes/ch03.txt`. The top of that
file explains the format. There are four kinds of blocks, each tagged with its section:

```
## SUMMARY 3.4
In short: Your explanation here, with math like \(v = v_0 + at\).
Watch out: The common mistake.

## QUIZ 3.4
Q: Your question?
A) First choice
B) Second choice
Answer: B
Why: Shown after the student answers.

## DRILL 3.4
Q: A car accelerates from rest at \({{a}}\ \text{m/s}^2\) for \({{t}}\ \text{s}\). How far does it go?
Let: a = 2 to 6 by 2; t = 2 to 5 by 1
Answer: 0.5*a*t^2
Wrong: a*t^2 | You left out the 1/2.
Wrong: a*t | That's the final velocity.
Unit: m
Work: \Delta x = \tfrac12({{a}})({{t}})^2 = {{answer}}\ \text{m}

## GRAPH 3.2
Q: Tap the moment the velocity is zero.
Plot: x = 4*t - t^2; t from 0 to 4; y from 0 to 5
Tap: t = 2
Why: The slope of x(t) is zero at the top.
```

Drills get new numbers every time and are answered by tapping a choice. Each `Wrong:`
line is a tempting wrong answer plus the feedback a student sees if they pick it.

To edit on GitHub: open `notes/ch03.txt`, tap the pencil icon, make your changes, and
press **Commit changes**. The live site updates within a few minutes.

If you make a mistake, like an `Answer:` letter that doesn't match a choice, the app
skips that block and lists the problem with its line number on the **About** page
(the "i" button at the top).

## Changing the app itself

1. Find the file in [WHERE_THINGS_ARE.md](WHERE_THINGS_ARE.md) and change it.
2. In `index.html`, change `APP_VERSION` to any new text, like today's date. The next time a student opens the app, the phone downloads
   the new version in the background and then shows "A new version of the app is ready." Without a tap on Update, the new version is
   there at the opening after that. If one of its files is missing or has a mistake that would break the app, phones stay on the
   version they have.
3. If you add a new file in `js/`, also add its name to the `APP_FILES` list in `index.html`. A new page goes in
   part 2 of the list and a new toy in part 3. Part 1 is what the first visit waits for, so keep it short.

Notes, settings and schedule edits don't need this. They show up by themselves, a second or so after the app opens.

## How the garden works

- Each section has its own plant. Every question answered right on the first try grows it,
  and a set number of right answers makes it bloom. Each bloom adds a rocket part, and a
  full rocket unlocks the launch pad, where students predict a flight with real kinematics.
- The Grow button picks the first section that hasn't bloomed yet. Students can also tap any
  plant to grow that section.
- A question with set choices grows a plant once a day, so students can't bloom a flower by
  repeating one question. Number drills get new numbers every time, so they count every time.
- Wrong answers never shrink a plant; the question comes back the next day.
- Progress is saved in the student's browser only. There are no accounts and nothing is
  sent anywhere. Students can copy a backup code to move their garden to another device.
  One code holds the gardens from every chapter.
- Teachers can turn on a fully grown preview garden from the About page.

### Changing the pace: `settings.txt`

```
Questions per review: 5
Right answers to grow a flower: 15
Reviews per day: 0
Show class dates: yes
```

With these numbers one review grows a flower by about a third, and three reviews bloom it.
`Reviews per day: 0` means no limit, so anyone can grow their garden as fast as they can
answer. Set it to 1 or 2 to slow students down. Practice is always open and never grows plants.

### Class dates: `schedule.txt`

Each line is a date and the sections taught that day, like `1/29: 3.1, 3.2`,
`2/1: 3.3 to 3.6`, or `1/25: Ch. 1`. The date shows on the section's page so students can
find that day's notes. Set `Show class dates: no` in `settings.txt` to hide them.

If either file has a mistake, the About page (the "i" button) lists the line number.

## Putting it online with GitHub Pages (one time setup, easiest on a computer)

1. Create a free account at github.com if you don't have one.
2. Create a new **public** repository, for example `freebody`.
3. On the new repository page, choose **uploading an existing file** and drag in
   everything from this folder (keep the folders as they are). Press **Commit changes**.
4. Go to **Settings › Pages**. Under "Build and deployment", set Source to
   **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
5. After a minute or two the page shows your site's address, something like
   `https://yourname.github.io/freebody/`. That's the link for students.

## Adding a chapter

The extraction script reads OpenStax's own source files:

```
git clone https://github.com/openstax/osbooks-university-physics-bundle
python3 tools/extract.py osbooks-university-physics-bundle book/ch04.json m58289 m58293 4 "Motion in Two and Three Dimensions"
```

The module ids for each chapter are listed in
`collections/university-physics-volume-1.collection.xml` in that repository.
Skip each chapter's first module, which is its introduction.
A chapter appears in the app's chapter list as soon as `book/chNN.json` is on the site
(two digits, like `ch04`). Add `notes/chNN.txt` for its summaries and review items, in the
same format as `notes/ch03.txt`. Files inside a folder have to be uploaded from inside that
folder on GitHub.

### Physics 2

Physics 2 uses [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2),
Chapters 5 through 16 (electricity and magnetism). Its files keep the book's own chapter numbers in their own folders:
`book2/ch05.json` and `notes2/ch05.txt`. When `settings.txt` says `Physics 2: on`, the chapter menu, the Equations and Review tabs have a
Physics 1 / Physics 2 switch, and each Physics 2 chapter has its own garden. Add `--volume 2` when extracting:

```
python3 tools/extract.py osbooks-university-physics-bundle book2/ch05.json m58412,m58413,m58415,m58722,m58416,m58417,m58418 - 5 "Electric Charges and Fields" --volume 2
```

The module ids are in `collections/university-physics-volume-2.collection.xml`. Figures still go in `img/`
(Volume 2 figure names start with `CNX_UPhysics_22` and up, so they never clash with Volume 1).
`schedule.txt` dates apply to Physics 1 only. In `settings.txt`, a line like `Physics 2 Chapter 5`
starts settings for one Physics 2 chapter.

## Licenses

- **Content** (everything in `book/`, `notes/`, and `img/`) is adapted from
  *University Physics Volume 1* by Samuel J. Ling, Jeff Sanny, and William Moebs,
  published by OpenStax, and is shared under
  [CC BY NC SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
  Access for free at https://openstax.org/books/university-physics-volume-1/pages/1-introduction. It may not be used commercially, and changes
  must be shared under the same license. See `CONTENT-LICENSE.md`.
- **Code** (`index.html`, `style.css`, `sw.js`, `js/` and `tools/`) is under the MIT License. See `LICENSE`.

Freebody Physics is not affiliated with or endorsed by OpenStax or Rice University.


## Offline and the book reader

The app works with no signal. `sw.js` keeps the app itself on the phone as one ready made page, so it opens the same way with or
without a connection. A few seconds after the app starts online it also saves every chapter's book and notes files and their figures,
in a database on the phone. (Not in a browser cache: an iPhone reads through every cached file before it shows the first page, so
hundreds of them make the app slow to open.) Students can add the app to their Home Screen (Share, then Add to Home Screen on
iPhone; Install app in Chrome on Android). The About page says how long the app took to open.

The book reader (`#read`) has the full text of University Physics Volume 1. A chapter is saved on the phone when
it's opened, and the reader's contents page has a button to save the whole book (about 18 MB). To rebuild it:

```
python3 -I tools/fulltext.py <path to osbooks-university-physics-bundle> read
```

Credited photos are included with their credit lines. `tools/photos.py` decides which ones stay out because they may
not be openly licensed; the app has to stay noncommercial for the rest to be allowed.
