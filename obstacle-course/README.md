# 🏁 The Cutebot Obstacle Course

This is the final challenge! Your Cutebot must get from **START** to the **GARAGE**
all by itself, using every skill you've learned.

```
 ┌───────┐                                                   ┌────────┐
 │ START │══╗                                                │ GARAGE │
 └───────┘  ║  ① CURVY ROAD                                  │  ▓▓▓▓  │ ← wall
            ╚══╗   ╔══╗   ╔═══ ② THE GAP ══   ═══╗           └───▲────┘
               ╚═══╝  ╚═══╝                      ║               ║
                                                 ║ ③ TUNNEL      ║ ⑥ HOME
                                              ┌──╫──┐            ║   STRETCH
                                              └──╫──┘            ║
                                                 ║               ║
                         ⑤ ZIG-ZAG  ╔═╗ ╔═╗ ╔════╝   ④ BOULDER   ║
                              ╔═════╝ ╚═╝ ╚═╝          ║  📦  ║ ║
                              ╚════════════════════════╩═════╩═╝
```

*(Your course doesn't have to look like this. Mix the stations however fits your room!)*

## 🧱 Stations

| # | Station | What's there | Skill needed | Lesson |
|---|---|---|---|---|
| 0 | **Start box** | 30 × 30 cm box at the start of the line | Press A and go | 2 |
| 1 | **Curvy Road** | 2–3 gentle S-curves | Line following | 8 |
| 2 | **The Gap** | A 5–8 cm break in the line, on a **straight** part | Drive straight when the line disappears | 8, Course runner |
| 3 | **Tunnel** | A cardboard tunnel over the line (at least **20 cm tall**) | Keep following in the dark | 8 |
| 4 | **Boulder** | A box (about 10 × 10 cm) sitting **on** the line, on a straight part with room on the right | Detect, drive around, find the line | 6, 9 |
| 5 | **Zig-Zag** | 3 corners, a bit sharper than the curves | Slower, careful steering | 8 |
| 6 | **Garage** | The line ends near a wall or a big box | Stop before the wall and celebrate! | 6, 9 |

### ⭐ Bonus stations (for teams that want more)
| Station | Idea |
|---|---|
| **Second boulder** | Add another obstacle. Change `obstaclesOnCourse` to 2! |
| **Cup push** | A paper cup sits beside the line. Score bonus points for knocking it out of a circle without leaving the line for long. |
| **Light show** | Bonus points for a custom headlight and music celebration in the garage. |
| **Speed run** | A separate timed lap of just the Curvy Road. |

## 🛠️ Building tips (for mentors)

- **Surface:** White poster boards taped together, or a light, smooth, non-shiny floor.
- **Line:** Matte black electrical tape, about **19 mm (¾")** wide. Press it down well. Bumps can catch the wheels.
- **Curves:** No tighter than about a **15 cm radius**. Make corners by overlapping short pieces of tape.
- **Gap:** Only on **straight** sections, and no longer than **8 cm**.
- **Boulder:** Use something **hard and flat-faced** (a box, not a stuffed animal) so the ultrasonic sensor sees it.
  Leave **at least 35 cm** of clear space on the right side for the robot to drive around it,
  and keep the line **straight** for 40 cm after the boulder.
- **Tunnel:** It must be tall and open enough that the sensor doesn't think the tunnel roof is an obstacle.
  Test it! If the robot "dodges" the tunnel, make the entrance taller or wider.
- **Garage wall:** A flat box or book, square to the line, 5–10 cm past where the tape ends.
- **Lighting:** Avoid bright sunlight on the course. It can confuse the line sensors.
- Build the course **before Session 11** so teams can practice on each station.

## 🏆 Scoring

Each team gets **3 runs**. **The best run counts.**

| Points | How to earn them |
|---|---|
| **+10** | Each station cleared without help (stations 1–5) |
| **+20** | Parks in the garage **without touching the wall** |
| **+5** | Victory celebration (lights + sound) in the garage |
| **+10** | Each bonus station cleared |
| **−5** | Each **"hand of help"**: you touch the robot to put it back on the line |
| **Tiebreaker** | Fastest time |

**Rules**
1. Once you press **A**, hands off! The robot must drive itself.
2. If the robot gets stuck or leaves the course, you may take a **hand of help (−5)**.
   Put it back on the line just *before* the station where it got lost.
3. Between runs you get **2 minutes** to change code. Tuning is engineering!
4. Remote control (Lesson 10) is allowed **only** for driving back to the start between runs.

## 💻 The demo course runner: [`main.ts`](main.ts)

This program combines every lesson. It's a **reference**: teams should build their own
from their Lesson 9 code, then compare with this one or borrow ideas.

### How it thinks (its modes)
```
STOPPED ──A──► FOLLOW ──obstacle & still more boulders──► DODGE ──► SEARCH ──line found──► FOLLOW
                 │
                 └──wall & all boulders dodged──► FINISHED (park + dance)
```

The trick for the garage: the robot **counts** how many obstacles it has dodged. After it has
dodged every boulder (`obstaclesOnCourse`), the next thing it "sees" must be the garage wall.

### Tuning checklist 🔧
Test each station **3 times** and change only **one number at a time**.

| Problem | Setting to change |
|---|---|
| Flies off curves or the Zig-Zag | Lower `fast` |
| Wobbles on straight parts | Raise `slow` a little |
| Gets lost at The Gap | Raise `gapTime` |
| Drives off the course when it loses the line on a curve | Lower `gapTime` |
| Hits the boulder before dodging | Raise `tooClose` |
| Clips the boulder while going around | Raise `dodgeSide` or `dodgePast` |
| Turns are too much or too little | Change `turnTime` (re-check it with Lesson 3!) |
| Celebrates at the wrong time | Check `obstaclesOnCourse` |
| Was working, now acting weird | **New batteries!** Then re-tune. |

## 🧪 Course-day checklist
- [ ] Fresh batteries in every robot
- [ ] Each team's code is downloaded and tested on at least one station
- [ ] Stopwatch, score sheet, and pencil ready
- [ ] Each team's radio group is different (if using remotes)
- [ ] Cheering voices warmed up 📣
