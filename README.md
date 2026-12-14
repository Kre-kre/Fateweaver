# FATEWEAVER — An Oracle for the Creative Soul

A ritual space for writers, artists, musicians and every kind of maker. It looks after the *maker*, not the manuscript: the block, the fear, the perfectionism, the gap between the vision in your head and what reaches the page.

## The rooms

- **Today**: one card a day, a line of counsel, one question, and a place to note what it stirs.
- **The Threshold**: you say what you make and how the work feels today (stuck, flooded, numb, afraid, lost, alive), plus, if you like, what you're working on and where it hurts.
- **The Mirror** (every maker): three cards. *The Hidden One* shows who or what is hiding in your work. *The Turning* shows what the work is afraid to let happen. *The Ground* shows where its truth lives. A reversed card speaks to your resistance.
- **The Seed** (storytellers): pick a genre, draw three cards, get a story seed.
- **The Reading**: an answer to today's feeling, a message from each card, three questions to sit with, and *a small door*, a 10–20 minute act fitted to your feeling and your craft.
- **The Chamber**: a quiet page to make in. Your cards sit beside it, an optional soft timer runs, there are no word counts, and it saves as you go. If you pause, a question is whispered.
- **Your Sky**: catch fragments of the vision as stars (an image, a feeling, a sound, a line, a memory) and weave threads between them. Each project has its own sky.
- **The Journal**: every reading, session and daily card, plus your "weather" (which feelings have visited this month). You can export and import it.
- **The Keepers**: interest list for the physical deck and the one-time Keeper unlock.

Everything a person makes is kept **only in their own browser**. There are no accounts, and no server sees it.

## See it on your computer

Double-click `index.html`. That's all it takes.

## Put it on the internet for free (GitHub Pages)

1. On GitHub, open this repository and go to **Settings → Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then press **Save**.
3. Wait a minute. Your site will be at `https://kre-kre.github.io/fateweaver/`.

## Turn on the waitlist and visit counting (optional)

Open `js/config.js` and fill in:

- **`waitlistEndpoint`**: create a free form at formspree.io and paste its URL. This turns on the sign-up form on the Keepers page. Sign-ups arrive in your email.
- **`goatcounterCode`**: create a free account at goatcounter.com and paste your site code. It counts visits privately, with no cookies and no tracking of individuals.
  - Events named `event/visit-day-7-13`, `event/visit-day-14-29` and so on show how many people **come back** a week or more after their first visit. That is the most important number to watch.
- **`prices`**: the prices shown on the Keepers page while you test what people will pay.

## Where things live

```
index.html        every room
styles.css        the look
js/config.js      your settings (above)
js/*.js           how each room works
data/mirror.js    what each card says to a maker      ← edit freely
data/feelings.js  the six feelings and small doors    ← edit freely
data/seeds.js     story seeds for each genre          ← edit freely
Assets/           your 18 card images
```

The words in `data/` are the soul of the oracle. Change them as much as you like; keep the quote marks and commas where they are.
