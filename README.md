# Data Engineering Final Revision 🎮

![Status](https://img.shields.io/badge/status-in%20development-orange) ![Slides covered](https://img.shields.io/badge/slides%20covered-71%2F71-success) ![No build step](https://img.shields.io/badge/build%20step-none-success)

> 🚧 **Work in progress:** this study game is still being updated. Mistakes reported by students are fixed and new improvements are added regularly.

Gamified revision for **Data Engineering – Chapter 6: ETL of time-series, images, texts, and tabular data**.

🌐 **Play:** https://data-engineering-final-revision.vercel.app

![Data Engineering revision game start screen](docs/screenshot-home.png)

- 10 topics + a Final Boss, covering all 71 slides
- Each topic: 📖 Learn (visuals) → 🧠 Memorize (exact slide wording) → 💻 Code → 🧮 Calc → ⚔️ Test (one question at a time)
- 🎲 **New-Data Arena** — mixed calculations, code-output and scenario questions from all topics, generated with new data every round
- ❓ **Ask a question** — free in-browser slide search everywhere; Claude-powered answers when opened on claude.ai
- 📎 **Original slides:** [Chapter6_ETL_of_time-series_images_texts_and_tabular_data.pptx](Chapter6_ETL_of_time-series_images_texts_and_tabular_data.pptx)

## 🗺️ Status & roadmap

**Done so far**
- [x] 10 topics + Final Boss covering all 71 slides of Chapter 6
- [x] Learn, Memorize, Code, Calc and Test steps for every topic
- [x] Quest map showing how the topics connect
- [x] ❓ Ask-a-question box (free slide search + Claude on claude.ai)
- [x] Original PPT download
- [x] Original slide pictures on every Learn card
- [x] Progress tracking (resume, completed ticks)
- [x] 🎲 New-Data Arena: mixed questions with new numbers every round
- [x] 📕 Mistake Review: wrong / "I don't know" answers come back after the Final Boss
- [x] 🧭 Flow diagram for every topic after its test

**Ongoing**
- [ ] Fixing content errors as they're reported (diagrams and wording checked against the slides)
- [ ] More improvements will be listed here as they're planned

## Edit / run
Static site, no dependencies. Open `index.html` to play locally.
To change content, edit the files in `src/` and run `./build.sh` (rebuilds `index.html`).
Every push to `main` is deployed automatically by Vercel.

## License
The game's code is under the [MIT License](LICENSE).
**The lecture slides (`.pptx`) are not covered by this license** — they remain © Online Resources, Dr. Salam Fraihat, and Dr. Ghazi, and are included only for students' personal study.
