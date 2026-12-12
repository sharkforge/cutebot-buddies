# 📚 Cutebot Buddies Learning Plan

**Ages:** 10–12  **Format:** 12 sessions × 60–75 minutes  **Group size:** pairs of kids, one robot per pair
**Tools:** micro:bit + Cutebot, MakeCode Blocks (JavaScript for anyone who wants it)

## 🎯 The final goal

In the last session, each team's Cutebot runs a **complex obstacle course on its own**.
The course has line-following curves, a wall to stop at, an obstacle to steer around,
a gap in the line, and a parking box. To get there, kids learn the big ideas of programming
one at a time, and each idea becomes a "skill" their robot will need on course day.

| Programming idea | Robot skill it unlocks | Session |
|---|---|---|
| Sequences (doing steps in order) | Drive a planned path | 2 |
| Loops | Repeat moves (squares, zig-zags) | 3 |
| Variables | Tune speed and turn timing | 4 |
| Functions | Reusable moves like `turnLeft90()` | 5 |
| Sensors + conditionals (if/else) | Stop before hitting a wall | 6–7 |
| Continuous decisions (forever loop) | Follow a line | 8 |
| States / modes | Switch between line-following and dodging | 9 |
| Debugging + tuning | Make it reliable | 11 |

## 🗓️ Course at a glance

| # | Session | Lesson folder | Kids will be able to… |
|---|---|---|---|
| 1 | Hello, micro:bit! | `01-hello-microbit` | Use the editor, simulator, LEDs, buttons, and download code |
| 2 | First Drive | `02-first-drive` | Make the Cutebot drive forward, back, and turn, and light its headlights |
| 3 | Shapes and Loops | `03-shapes-and-loops` | Use a `repeat` loop to drive a square, then tune it |
| 4 | Speed and Variables | `04-speed-and-variables` | Control each wheel, make curves, and store speed in a variable |
| 5 | Functions | `05-functions` | Make their own blocks (`turnLeft90`, `victoryDance`) |
| 6 | Robot Eyes | `06-distance-sensor` | Read the ultrasonic sensor and use `if/else` to react |
| 7 | Obstacle Avoider | `07-obstacle-avoider` | Write a robot that wanders without crashing |
| 8 | Line Follower | `08-line-follower` | Use the two line sensors to follow a track |
| 9 | Smart Robot (Modes) | `09-smart-robot` | Combine sensors with a `mode` variable (a state machine) |
| 10 | Bonus: Radio Remote | `10-radio-remote` | Drive the robot with a second micro:bit (for recovery and fun) |
| 11 | Course Prep and Tuning | `obstacle-course/` | Test each course section, debug, and tune numbers |
| 12 | 🏁 Obstacle Course Challenge | `obstacle-course/` | Run the full course, then share and celebrate |

> If you have fewer sessions, combine 1+2, skip 10, and combine 11+12.
> If you have more, give sessions 8 and 9 two days each. They're the hardest.

---

## 🧩 How every session runs (a routine kids can count on)

| Time | What happens |
|---|---|
| 5 min | **Warm-up:** "What did our robot learn last time?" Show one cool thing from last session. |
| 10 min | **Mini-lesson:** Introduce *one* new idea. Act it out with no computer if you can (see "Unplugged" in each session). |
| 30–40 min | **Build + test:** Pairs follow the lesson README. Driver/navigator swap every 10 min. |
| 10 min | **Challenge:** Early finishers try the ⭐ challenges. Everyone tries at least ⭐1. |
| 5 min | **Show and tell + cleanup:** One team demos. Power switches OFF. Batteries checked. |

**Mentor rule of thumb:** Ask before you tell. "What do you think the robot did?
What did you *want* it to do? Which block is responsible?"

---

## Session details

### Session 1: Hello, micro:bit! 👋
**Goal:** Get comfortable with MakeCode before adding wheels.
- **New ideas:** event (`on button pressed`), `on start` vs `forever`, the simulator, downloading
- **Vocabulary:** *program, block, event, simulator, download*
- **Unplugged (5 min):** "Robot Teacher." One kid gives exact instructions to make a
  peanut-butter sandwich (or draw a square). The other follows them *exactly*. Laugh at the bugs!
- **Build:** Show a happy face on start. Button A shows a heart, B shows your name,
  and A+B plays a tune.
- **Check for understanding:** Can they explain the difference between `on start` and `forever`?
- **⭐ Challenges:** Make an animation with 3+ icons. Make a dice that shows 1–6 on shake.

### Session 2: First Drive 🚗
**Goal:** Make the robot move with *timed* moves.
- **New ideas:** sequence (order matters), add the Cutebot extension, timed movement
- **Key blocks:** `Go forward at speed 50% for 1 seconds`, `Stop car immediately`, `Set LED headlights`
- **Vocabulary:** *sequence, extension, motor, speed, percent*
- **Unplugged:** Kids act as robots. The navigator calls out "forward 2 steps, turn right."
- **Build:** Press A to drive forward, backward, turn left, and turn right, with headlight colors for each move.
- **Check for understanding:** If we swap two blocks, what changes?
- **⭐ Challenges:** Drive out and back to start. Light green when moving and red when stopped.

### Session 3: Shapes and Loops 🔁
**Goal:** Stop copy-pasting and use loops.
- **New ideas:** `repeat N times`, **tuning** (changing numbers until it works)
- **Vocabulary:** *loop, repeat, iterate, calibrate*
- **Unplugged:** Write the "square" as 8 instructions, then circle the pattern and say "repeat 4."
- **Build:** Drive a square. Kids **tune** the turn time until the corners are close to 90°,
  and record their number in a "robot logbook." They'll reuse it!
- **Check:** Why is a loop better than copying 4 times? (Shorter, and you fix it in one place.)
- **⭐ Challenges:** Triangle (120° turns). Zig-zag. A star!

### Session 4: Speed and Variables 🎚️
**Goal:** Control each wheel separately and use variables.
- **New ideas:** differential drive (different wheel speeds make curves and spins), **variables**
- **Key block:** `Set left wheel speed __% right wheel speed __%` (-100 to 100)
- **Vocabulary:** *variable, value, negative number, differential drive*
- **Unplugged:** Two kids link arms as "wheels." What happens if the left walks faster? If one walks backward?
- **Build:** A `speed` variable. Button A speeds up, B slows down, and the micro:bit shows the speed.
  Then try curves (50/20) and spins (50/-50).
- **Check:** What wheel speeds make the robot spin in place? Curve right?
- **⭐ Challenges:** Drive a figure 8. Make a "slow-down" ramp with a loop.

### Session 5: Functions 🧱
**Goal:** Build custom blocks for moves the robot will reuse on course day.
- **New ideas:** **function** (a named group of blocks), calling a function, parameters (optional)
- **Vocabulary:** *function, call, define, reuse, parameter*
- **Unplugged:** "Do the Hokey Pokey" is a function. Calling it is easier than saying every step!
- **Build:** `turnLeft90`, `turnRight90`, `driveForward(seconds)`, and `victoryDance`. Use them to drive an L-shaped path.
- **Check:** If your turns are off, how many places do you need to fix? (Just one!)
- **⭐ Challenges:** `celebrate` with lights and music. A `driveSquare(size)` function.

### Session 6: Robot Eyes (Ultrasonic Sensor) 👀
**Goal:** Read a sensor and make decisions.
- **New ideas:** **sensor input**, **conditionals** (`if / else`), **comparison** (`<`, `>`)
- **Key block:** `HC-SR04 Sonar unit cm`
- **Vocabulary:** *sensor, input, condition, if/else, compare, centimeter*
- **Unplugged:** "Red light, green light" with a ruler. If the distance is < 20 cm, freeze!
- **Build:** Show the distance on the LEDs. Then drive forward and **stop before the wall**,
  with headlights showing green (far), yellow (close), and red (too close).
- **⚠️ Gotcha to teach:** The sensor gives **0** when it can't see anything (too far,
  or a soft or angled object). Treat 0 as "nothing there."
- **Check:** What's the condition for "too close"? What should happen otherwise?
- **⭐ Challenges:** Beep faster as it gets closer (parking sensor!). Back up if something comes toward it.

### Session 7: Obstacle Avoider 🧱↩️
**Goal:** A robot that decides on its own, over and over.
- **New ideas:** `forever` loop + `if`. Randomness (`pick random`).
- **Vocabulary:** *autonomous, algorithm, random*
- **Build:** Wander forward. If something is closer than 15 cm: stop, back up, turn (random left or right), and keep going.
- **Check:** Draw the algorithm as a flowchart on paper *before* coding.
- **⭐ Challenges:** Count how many obstacles it dodged (show with button B). Escape a cardboard box "maze."

### Session 8: Line Follower 〰️
**Goal:** Use the two line sensors to follow a black tape track. This is the core course skill.
- **New ideas:** multiple conditions (`else if`), constant small corrections
- **Key block:** `Tracking state is [both on line / left on line / right on line / both off line]`
- **Vocabulary:** *line sensor, infrared, reflect, correction*
- **Unplugged:** One kid is blindfolded and follows a rope on the floor using only "too far left / too far right" hints.
- **Build:** Four cases: both on line → straight, only left on line → steer left,
  only right on line → steer right, both off → search in the last direction.
- **Track tips:** Use black electrical tape on white poster board. Make curves gentle at first (wider than a dinner plate).
- **⚠️ Gotcha:** Too much speed means the robot flies off curves. Start at 30–40% and work up.
- **Check:** What should the robot do when *only the left* sensor sees the line? Why?
- **⭐ Challenges:** Tighter curves. Fastest lap with a stopwatch. Remember the last turn so it finds the line again.

### Session 9: Smart Robot (Modes / State Machine) 🧠
**Goal:** Combine line following + obstacle detection, the way the final course needs.
- **New ideas:** a `mode` variable (a **state machine**): the robot is always in one mode,
  and certain events switch it to another.
- **Vocabulary:** *state, mode, transition, priority*
- **Unplugged:** A traffic light is a state machine: green → yellow → red → green.
  Kids draw the robot's modes: `FOLLOW` → (wall close) → `DODGE` → (line found) → `FOLLOW`.
- **Build:** The robot follows the line. If an obstacle is in the way, it steers around it
  and searches for the line again. Button B stops everything (`STOPPED` mode).
- **Check:** Which should win: "obstacle ahead" or "follow the line"? (Safety first: obstacle!)
- **⭐ Challenges:** A `FINISHED` mode when both sensors see a wide black "finish" bar. Different headlight color for each mode.

### Session 10: Bonus: Radio Remote 📡
**Goal:** Drive with a second micro:bit as a controller. It's great for fun, and for
"rescue mode" if a robot gets stuck during practice.
- **New ideas:** radio messages, sender vs receiver, tilt (accelerometer)
- **Vocabulary:** *radio, group, send, receive, accelerometer*
- **Build:** The controller sends numbers (button A, button B, and tilt). The robot receives them and moves.
- **⚠️ Each team must pick a different radio group number** or they'll drive each other's robots! (Fun once, chaos after that.)
- **⭐ Challenges:** Steering by tilting. A "horn" button.

### Session 11: Course Prep and Tuning 🔧
**Goal:** Test each section of the course **separately** and make the code reliable.
- **New idea:** **debugging** strategies. Change *one* number at a time. Use headlights and
  sounds to show what the robot is "thinking." Fresh batteries change speeds!
- **Activities:**
  1. Walk the course and draw it as a map. Label which skill each section needs.
  2. Import the course runner (`.../cutebot-buddies/obstacle-course`) *or* build up your Session 9 code.
  3. Test each station 3 times and log the result: ✅ / ❌ / what went wrong.
  4. Tune: speeds, the obstacle distance, the dodge turn time, and the search behavior.
- **Check:** Every team can explain one bug they found and how they fixed it.

### Session 12: 🏁 Obstacle Course Challenge
**Goal:** Run the course, cheer each other on, and reflect.
- Each team gets **3 attempts**. Their best score counts (see the scoring in `obstacle-course/README.md`).
- Teams may change code **between** attempts (2 min max). That's real engineering!
- **Awards ideas:** Fastest Run, Most Stations Cleared, Best Comeback, Cleverest Code,
  Best Team Communication, Best Robot Personality (lights and sounds).
- **Reflection (write or say):** What was the hardest bug? What would you add next?

---

## 🧭 Differentiation

| If a team is… | Try… |
|---|---|
| Stuck or frustrated | Import the lesson demo (Import → Import URL, see the main README), run it, then change *one* thing. Pair with a buddy team. |
| On track | The ⭐ challenges in the lesson README |
| Flying ahead | Switch to **JavaScript** view and write a feature in text. Add a servo gripper (`Set servo S1 angle`). Make line following smoother with more speed levels. Write their own course station. |

## ✅ Skills checklist (for kids to track progress)

Kids can copy this into their robot logbook and tick each one off.

- [ ] I can download code to my micro:bit
- [ ] I can make my Cutebot drive and turn
- [ ] I can use a loop to repeat moves
- [ ] I can use a variable to change speed
- [ ] I can make my own function
- [ ] I can read the distance sensor and use if/else
- [ ] My robot can avoid obstacles by itself
- [ ] My robot can follow a line
- [ ] My robot can switch modes
- [ ] I fixed a bug by changing one thing at a time
- [ ] My robot finished the obstacle course! 🏆

## 📒 Robot logbook template

Keep these numbers. They're different for every robot!

| Setting | My number | Notes |
|---|---|---|
| 90° turn time at 50% speed | ___ seconds | |
| Safe stopping distance | ___ cm | |
| Best line-follow speed | ___ % | |
| Steering speeds (fast / slow wheel) | ___ / ___ | |
| Radio group | ___ | |
