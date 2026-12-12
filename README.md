# 🤖 Cutebot Buddies

Learn to code a real robot, then send it through an obstacle course.

This repo is the demo code and lesson guide for kids **ages 10–12** who are
learning to program the [ElecFreaks Cutebot](https://www.elecfreaks.com/cutebot.html)
with a **BBC micro:bit** in [Microsoft MakeCode](https://makecode.microbit.org/#editor).
You'll build programs with **code blocks**. Every lesson also includes the
**JavaScript** version, so you can see how blocks and text code match up.

> **The big goal:** By the end, your Cutebot drives itself through a tricky
> obstacle course. It follows lines, dodges walls, and finds its way to the finish!

---

## 🧰 What you need

| Item | Notes |
|---|---|
| ElecFreaks **Cutebot** car | The classic Cutebot (not Cutebot Pro) |
| **BBC micro:bit** (V2 recommended) | V1 works too. V2 has a speaker for sounds. |
| **Micro-USB cable** | Must be a *data* cable, not just a charging cable |
| **3 × AAA batteries** | Go in the Cutebot's battery box. Have spares! |
| Computer with **Chrome or Edge** | Lets you download straight to the micro:bit with WebUSB |
| Black electrical tape (≈19 mm wide) + white poster board or a light floor | For line-following tracks |
| Cardboard boxes, books, cups | For walls and obstacles |

---

## 🚀 Getting started (do this once per project)

1. Go to **https://makecode.microbit.org/#editor** and click **New Project**.
2. Click the **⚙️ gear → Extensions** (or the **Extensions** block category).
3. Search for **`cutebot`** and click the **Cutebot** extension by ElecFreaks.
   A green **CuteBot** category shows up in your blocks list. 🎉
4. Open a lesson folder (for example [`lessons/02-first-drive`](lessons/02-first-drive)).
5. **Option A (build it yourself, recommended):** Follow the pictures and steps
   in the lesson's `README.md` and drag the blocks in yourself.
   **Option B (load the demo):** Click **JavaScript** at the top of the editor,
   delete what's there, paste in the lesson's `main.ts`, then click **Blocks**.
   Your code turns into blocks!
6. Plug in the micro:bit, click **Download**, and follow the steps to
   **pair** it (WebUSB). After pairing, Download sends the code straight to the robot.
7. Slide the Cutebot's power switch **ON** and watch it go!

> 💡 **Tip:** Try your code in the **simulator** (the picture of a micro:bit on the
> left) before downloading. The simulator can't move a real car, but it can
> catch lots of mistakes.

### Importing this whole repo into MakeCode

The root of this repo is a working MakeCode project ([`pxt.json`](pxt.json) +
[`main.ts`](main.ts)), and it already includes the Cutebot extension.
In MakeCode, click **Import → Import URL** and paste this repository's GitHub URL.
The starter program will open, ready to download.

---

## 🗺️ What's in this repo

```
cutebot-buddies/
├── README.md               ← you are here
├── LEARNING_PLAN.md        ← the full 12-session course plan (for kids + mentors)
├── main.ts / pxt.json      ← starter project (import this into MakeCode)
├── lessons/
│   ├── 01-hello-microbit/      Lights, buttons, and the simulator
│   ├── 02-first-drive/         Make the Cutebot move!
│   ├── 03-shapes-and-loops/    Drive a square with a loop
│   ├── 04-speed-and-variables/ Wheel speeds, curves, and variables
│   ├── 05-functions/           Teach your robot new "moves"
│   ├── 06-distance-sensor/     Robot eyes: the ultrasonic sensor
│   ├── 07-obstacle-avoider/    Drive around without crashing
│   ├── 08-line-follower/       Follow a black line on the floor
│   ├── 09-smart-robot/         Combine sensors with "modes"
│   └── 10-radio-remote/        Bonus: drive with a second micro:bit
├── obstacle-course/
│   ├── README.md           ← how to build and score the final course
│   └── main.ts             ← demo "course runner" program
└── docs/
    ├── block-cheatsheet.md ← every Cutebot block and what it does
    └── troubleshooting.md  ← "My robot won't…" fixes
```

Each lesson folder has:
- **`README.md`**: the mission, step-by-step instructions, and challenges
- **`main.ts`**: working demo code you can paste in to compare with yours
  (Lesson 10 has two programs instead: `controller.ts` and `robot.ts`)

---

## 🧠 How the Cutebot "sees" and moves

| Part | What it does | Block category |
|---|---|---|
| Two motors (left + right wheels) | Drive, turn, and spin | `CuteBot → Set left wheel speed…` |
| Ultrasonic sensor (the "eyes" on the front) | Measures distance to things, like a bat | `CuteBot → HC-SR04 Sonar unit cm` |
| Two line sensors (underneath) | Tell black line from white floor | `CuteBot → Tracking state is…` |
| Two RGB headlights | Light up in any color | `CuteBot → Set LED headlights…` |
| micro:bit | The brain: LEDs, buttons, speaker, radio | `Basic`, `Input`, `Music`, `Radio` |

The full list is in [`docs/block-cheatsheet.md`](docs/block-cheatsheet.md).

---

## 🛟 Safety and robot care

- Test on the **floor**, not on tables. Robots drive off edges!
- Turn the power switch **OFF** when you're not running code, to save batteries.
- Keep fingers and hair away from the wheels while they spin.
- If the robot acts weird or slow, **check the batteries first.**

---

## 👩‍🏫 For mentors and parents

- Read [`LEARNING_PLAN.md`](LEARNING_PLAN.md) for session timing, goals, vocabulary,
  and how to check what kids learned.
- Each session is planned for **60–75 minutes**. Kids work best in **pairs**:
  one "driver" (on the mouse) and one "navigator" (reads the steps). Swap every 10 minutes.
- Let kids build the blocks **themselves** first. Use `main.ts` only to compare
  or to get unstuck.
- The demo code uses the
  [`elecfreaks/pxt-cutebot`](https://github.com/elecfreaks/pxt-cutebot) extension, **v6.2.6**.
- Every robot is a little different (batteries, wheels, floor). Kids **will**
  need to adjust turn times and speeds. That tuning is part of the learning, not a bug!
