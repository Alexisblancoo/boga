<div align="center">

[Español](README.md) | [English](README.en.md)

<img src="img/logo-negro.png" alt="BOGA" width="160">

# BOGA

**A catalog website for a menswear store in Santa Cruz and Cochabamba, Bolivia: the customer builds a selection and sends it to the store in one tap.**

Made by **Alexis** ([@Alexisblancoo](https://github.com/Alexisblancoo)) and **Alan** ([@alanxsc](https://github.com/alanxsc))

[![Site: live](https://img.shields.io/badge/Site-live-success.svg)](https://alexisblancoo.github.io/boga/)
[![HTML · CSS · JS](https://img.shields.io/badge/HTML_%C2%B7_CSS_%C2%B7_JS-no_dependencies-E34F26.svg?logo=html5&logoColor=white)](index.html)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-222222.svg?logo=github&logoColor=white)](https://alexisblancoo.github.io/boga/)
[![Reel 9:16](https://img.shields.io/badge/Reel-9%3A16_%C2%B7_20_s-8A2BE2.svg?logo=instagram&logoColor=white)](video/boga-reel.mp4)
[![Built with AI agents](https://img.shields.io/badge/Built_with-AI_agents_as_a_team-2A0A0B.svg)](#ai-agents-working-as-a-team)
[![Status: client demo](https://img.shields.io/badge/Status-client_demo-orange.svg)](#status-and-whats-missing)

**[Open the site →](https://alexisblancoo.github.io/boga/)**

</div>

---

### Contents

- [Notice](#notice)
- [What is this?](#what-is-this)
- [How it works, explained for anyone](#how-it-works-explained-for-anyone)
- [The path of an order](#the-path-of-an-order)
- [AI agents working as a team](#ai-agents-working-as-a-team)
- [What we built](#what-we-built)
- [Repository layout](#repository-layout)
- [Run it locally](#run-it-locally)
- [Turn on WhatsApp](#turn-on-whatsapp)
- [Tests](#tests)
- [Status and what's missing](#status-and-whats-missing)

---

## Notice

> [!NOTE]
> **This site is a demo we presented to BOGA ([@boga.men](https://www.instagram.com/boga.men/)).**
>
> - **Photos and logo:** they belong to BOGA and are used only for this proposal.
> - **No prices or stock:** the site shows no invented prices. Customers ask for price and availability by message.
> - **No online payments:** nothing is charged on the site. The sale is closed in conversation with the store.

---

## What is this?

BOGA sells **pima cotton** basics and **100% linen** shirts. Until now, every sale started with a DM: "price?", "do you have it in M?", "send more photos". This site replaces that with **a single link** for the Instagram bio.

### What the customer sees
- **A moving hero** with the store video and the logo.
- **Materials:** what pima cotton and linen are, in two sentences.
- **Collection:** the store's lines. On phones it swipes sideways, like an app.
- **Your selection (the bag):** pick a line, size and quantity. The bag is saved on the phone even if the page is closed.
- **Fit profile:** height, weight and preferred fit. Entered once and included in every message, so the store doesn't ask for the size six times.
- **"Let you know I'm coming":** pick city, day and time slot, and whether the selection should wait in the fitting room. A pass with the summary is shown before sending.
- **One tap to write:** the message goes out ready (items, sizes, fit) to Instagram, and to WhatsApp once the store shares its number.

### What makes it different
It isn't a catalog with a WhatsApp button stuck on it. **The message the store receives already contains everything** that usually takes five messages to ask.

---

## How it works, explained for anyone

Think of the site as **a shop window with a waiter taking notes**:

- **The window** is three files (`index.html`, `estilos.css`, `app.js`). No server, no database, no passwords: GitHub Pages serves them as they are, for free.
- **The waiter's notepad** is the customer's own phone (`localStorage`). The selection and fit live there and never leave the phone until the customer decides to send them.
- **The waiter** is `app.js`: it gathers what the customer chose and turns it into a clear message for the store.
- **The store** receives the message on Instagram or WhatsApp and closes the sale as usual, by talking.

```mermaid
flowchart LR
    Customer["Customer<br/>(phone)"]
    subgraph Pages["GitHub Pages (free)"]
        Site["index.html · estilos.css · app.js<br/>.webp photos · store video"]
    end
    Notepad[("localStorage<br/>selection and fit<br/>(on their own phone)")]
    Store["BOGA<br/>Instagram / WhatsApp"]

    Customer -->|"opens the bio link"| Site
    Site <-->|"saves and remembers"| Notepad
    Site -->|"ready message<br/>in one tap"| Store
```

### Why this way?

1. **Effectiveness before scalability.** A store that just opened needs messages, not a system. Three files publish in minutes and have nothing that can go down.
2. **Zero monthly cost.** No paid hosting, no database, no plugins.
3. **The owner learns nothing new.** Sales still happen on Instagram or WhatsApp, as they already do.
4. **Light on phones.** WebP photos, animations that stop when the user asks for reduced motion, and a button to pause everything.

---

## The path of an order

```mermaid
flowchart TD
    A(["Link in the @boga.men bio"]) --> B["Hero<br/>See the collection"]
    B --> C["Pick line, size and quantity"]
    C --> D["Your selection<br/>(saved on the phone)"]
    D --> E{"What does the customer want?"}
    E -->|"Ask"| F["Ready message:<br/>items + sizes + fit<br/>+ price and availability"]
    E -->|"Try it on"| G["Let you know I'm coming:<br/>city, day and time slot<br/>→ pass with the summary"]
    G --> F
    F --> H{"WhatsApp number set?"}
    H -->|"Yes"| I["Opens WhatsApp<br/>with the message ready"]
    H -->|"Not yet"| J["Copies the message and opens<br/>the Instagram chat"]
    J -.->|"if the phone blocks copying"| K["Shows the message<br/>to copy by hand"]
```

---

## AI agents working as a team

We built the site by directing several AI models, each in the role it does best. The ones that write the most are the cheapest.

| Role | Model | What it does |
|---|---|---|
| **Orchestrator** | Claude Opus | Diagnoses, writes the orders and the tests, merges the work and publishes |
| **Planner** | Codex (high, read-only) | Reads the code and proposes what to do and in what order |
| **Executors** | DeepSeek · MiMo | Write the code, each on its own branch |
| **Visual validator** | Gemini Neon (look only) | Reviews phone and desktop screenshots and rejects what looks wrong |
| **Copy** | Gemini Helium | Site copy and video scripts |
| **Video** | Gemini in Antigravity + Remotion | The vertical reel synced to the music |

```mermaid
flowchart LR
    O["Orchestrator<br/>diagnosis + tests"] --> P["Planner<br/>plan by tasks"]
    P --> E1["Executor 1<br/>own branch"]
    P --> E2["Executor 2<br/>own branch"]
    E1 --> V{"Automated tests<br/>(phone and desktop)"}
    E2 --> V
    V -->|"pass"| G["Visual validator"]
    V -->|"fail"| E1
    G -->|"rejects"| O
    G -->|"approves"| Pub(["Published on GitHub Pages"])
```

### Team rules
1. **Test first, code second.** Every task comes with a checker that opens the site on a simulated phone and fails until the work is right.
2. **Each executor on its own branch.** Nobody steps on anyone else's work; the orchestrator merges at the end.
3. **The validator only looks.** It doesn't edit: if something looks wrong, it sends it back with details.
4. **Nothing invented.** No prices, addresses, hours or sizes the store hasn't confirmed.

---

## What we built

| Date | What |
|---|---|
| **2026-12-18** | First version of the site and the reel. Published on GitHub Pages with a link preview for sharing. |
| **2026-12-18** | Codex + Gemini debate: more direct copy, inflated phrases and photos that didn't show what they claimed were removed. New **fit profile** and visit pass. |
| **2026-12-19** | The store now speaks like a store ("Let you know I'm coming", "Drop by the store"). Lighter phone layout: swipeable collection, slimmer buttons. |
| **2026-12-19** | Hand photo animation (reveal + parallax), floating "See my selection (n)" button, phone polish and visual validation. |
| **2026-12-21** | **Editorial redesign (Alan):** token and type system, column hero with the video, editorial index, split-panel collection with a spec sheet and linen swatch, transparent bar that turns cream on scroll, and 107 automated tests. |
| **2026-12-21** | Fix for the hand photo parallax while scrolling; honest manual copy and the fit block closed by default. |
| **2026-12-21** | "Write on Instagram" button in the hero, **sticky selection bar** on phones, **three intent buttons** at the close, hero video without the burned-in logo and a fixed share image. |

---

## Repository layout

```text
boga/
├── index.html        the page (sections, bag, dialogs)
├── estilos.css       design and animations
├── app.js            selection, fit, message and animations
├── img/              .webp photos, logo, store video, share image
├── video/            1080×1920 vertical reel, frame sheet and report
├── capturas/         phone and desktop screenshots
├── pruebas/          116 in-browser tests (arnes.js + casos/)
└── docs/             editorial redesign plan
```

---

## Run it locally

Nothing to install. Open `index.html` with a double click, or serve it to test it as it runs online:

```bash
npx serve .
# or
python -m http.server 8000
```

---

## Turn on WhatsApp

On the first line of `app.js`:

```js
const TIENDA = { whatsapp: '7XXXXXXX', instagram: 'boga.men' };
```

8 digits, without the 591 country code. With that, every button switches from Instagram to WhatsApp.

---

## Tests

Tests live in `pruebas/` (not linked from `index.html`) and run in headless Chrome:

```bash
python -m http.server 8765
bash pruebas/correr.sh        # full suite
bash pruebas/correr.sh flujo  # a single group
```

You can also open `http://localhost:8765/pruebas/` in a browser to see each group's result.

---

## Status and what's missing

**Live:** https://alexisblancoo.github.io/boga/

To go from demo to the official site, BOGA still needs to confirm:

- [ ] WhatsApp number
- [ ] Address and hours of each store (with its Google Maps location)
- [ ] Real sizes and colors for each item
- [ ] Photos of the linen shirts and a close-up of the fabric
- [ ] Approval to use their photos

Palette: cream `#EFE8DC` · black `#0F0D0B` · ink `#3A332C` · paper `#CEC3AF` · line `#B5AA98` · khaki text `#6B5843` · khaki `#A59178` · muted `#7A6A58` · burgundy background `#1D0000` · burgundy accent `#7A2226` · burgundy notice/print `#2A0A0B`.
