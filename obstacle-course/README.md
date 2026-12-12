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

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/obstacle-course
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks.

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

### 🧩 The finished blocks

This is the same program as [`main.ts`](main.ts), written out block by block. It's big!
Build it **one function at a time** and test each skill on its own station before adding the next.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

**1. Settings and modes**

```text
on start
    set [fast] to [40]
    set [slow] to [8]
    set [tooClose] to [12]
    set [turnTime] to [0.45]
    set [gapTime] to [400]
    set [dodgeSide] to [0.8]
    set [dodgePast] to [1.2]
    set [obstaclesOnCourse] to [1]
    set [STOPPED] to [0]
    set [FOLLOW] to [1]
    set [DODGE] to [2]
    set [SEARCH] to [3]
    set [FINISHED] to [4]
    set [mode] to [0]
    set [distance] to [0]
    set [lastTurn] to [0]
    set [lostSince] to [0]
    set [dodged] to [0]
    set [startTime] to [0]
    call setMode ( STOPPED )

function setMode ( newMode )
    set [mode] to ( newMode )
    if < ( mode ) = ( STOPPED ) > then
        Stop car immediately
        Turn off all LED headlights
        show icon [😴 asleep]
    else if < ( mode ) = ( FOLLOW ) > then
        Set LED headlights [ALL] color [🟩 green]
        show arrow [North]
    else if < ( mode ) = ( DODGE ) > then
        Set LED headlights [ALL] color [🟥 red]
        show icon [😮 surprised]
    else if < ( mode ) = ( SEARCH ) > then
        Set LED headlights [ALL] color [🟦 blue]
        show icon [😕 confused]
    else if < ( mode ) = ( FINISHED ) > then
        Set LED headlights [ALL] color [🟪 magenta]
```

**2. Skill: line following and crossing gaps**

```text
function followLine
    if < Tracking state is [● ●] > then
        set [lostSince] to [0]
        Set LED headlights [ALL] color [🟩 green]
        Set left wheel speed ( fast ) % right wheel speed ( fast ) %
    else if < Tracking state is [● ◌] > then
        set [lostSince] to [0]
        Set left wheel speed ( slow ) % right wheel speed ( fast ) %
        set [lastTurn] to [0]
    else if < Tracking state is [◌ ●] > then
        set [lostSince] to [0]
        Set left wheel speed ( fast ) % right wheel speed ( slow ) %
        set [lastTurn] to [1]
    else
        if < ( lostSince ) = [0] > then
            set [lostSince] to ( running time (ms) )
        if < ( ( running time (ms) ) − ( lostSince ) ) < ( gapTime ) > then
            Set LED headlights [ALL] color [🟨 yellow]
            Set left wheel speed [30] % right wheel speed [30] %
        else
            Set LED headlights [ALL] color [🟦 blue]
            if < ( lastTurn ) = [0] > then
                Set left wheel speed [-20] % right wheel speed [30] %
            else
                Set left wheel speed [30] % right wheel speed [-20] %
```

**3. Skill: dodging the boulder and finding the line again**

```text
function dodgeObstacle
    Stop car immediately
    play tone [Middle A] for [1/8 beat]
    Go [Right] at speed [50] % for ( turnTime ) seconds
    Go [Forward] at speed [40] % for ( dodgeSide ) seconds
    Go [Left] at speed [50] % for ( turnTime ) seconds
    Go [Forward] at speed [40] % for ( dodgePast ) seconds
    Go [Left] at speed [50] % for ( turnTime ) seconds
    change [dodged] by [1]
    call setMode ( SEARCH )

function searchForLine
    if < Tracking state is [◌ ◌] > then
        Set left wheel speed [25] % right wheel speed [25] %
    else
        Go [Right] at speed [40] % for ( ( turnTime ) × [0.8] ) seconds
        set [lastTurn] to [1]
        set [lostSince] to [0]
        call setMode ( FOLLOW )
```

**4. Skill: parking in the garage and celebrating**

```text
function finish
    call setMode ( FINISHED )
    Stop car immediately
    show number ( round ( ( ( running time (ms) ) − ( startTime ) ) ÷ [1000] ) )
    repeat [2] times
        Set LED headlights [Right_RGB] color [🟪 magenta]
        Set LED headlights [Left_RGB] color [🩵 cyan]
        Set left wheel speed [60] % right wheel speed [-60] %
        pause (ms) [400]
        Set LED headlights [Right_RGB] color [🩵 cyan]
        Set LED headlights [Left_RGB] color [🟪 magenta]
        Set left wheel speed [-60] % right wheel speed [60] %
        pause (ms) [400]
    Stop car immediately
    play tone [High C] for [1/4 beat]
    play tone [High E] for [1/4 beat]
    play tone [High G] for [1/2 beat]
    show icon [😀 happy]
```

**5. Buttons and the brain**

```text
on button [A] pressed
    set [dodged] to [0]
    set [lostSince] to [0]
    set [startTime] to ( running time (ms) )
    call setMode ( FOLLOW )

on button [B] pressed
    call setMode ( STOPPED )

on button [A+B] pressed
    show number ( dodged )

forever
    if < ( mode ) = ( FOLLOW ) > then
        set [distance] to ( HC-SR04 Sonar unit [cm] )
        if < < ( distance ) > [0] > and < ( distance ) < ( tooClose ) > > then
            if < ( dodged ) < ( obstaclesOnCourse ) > then
                call setMode ( DODGE )
            else
                call finish
        else
            call followLine
    else if < ( mode ) = ( DODGE ) > then
        call dodgeObstacle
    else if < ( mode ) = ( SEARCH ) > then
        call searchForLine
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `function`, `call`, the `newMode` bubble | 🔵 Advanced → Functions. For `setMode`, click **Add a parameter → Number** and name it `newMode`. |
| `set … to`, `change … by`, all the variable bubbles | 🔴 Variables |
| `if … else if … else`, `and`, `=`, `<`, `>` | 🔷 Logic. Click the ➕ on an `if` block to add more branches. |
| `repeat … times` | 🟢 Loops |
| `−`, `×`, `÷`, `round` | 🟪 Math |
| `running time (ms)` | 🟣 Input → **… more** |
| `on button pressed` | 🟣 Input |
| `play tone` | 🟠 Music |
| `Tracking state is` (**●** = on the line, **◌** = off), sonar, wheel, and headlight blocks | 🟢 CuteBot |
| `forever`, `pause (ms)`, `show icon`, `show arrow`, `show number` | 🔵 Basic |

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
