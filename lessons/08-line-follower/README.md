# Lesson 8: Line Follower 〰️

**Mission:** Make your robot follow a black line on the floor. This is the #1 skill for the obstacle course!

## How the line sensors work
Under the Cutebot are **two infrared sensors** (left and right). They shine invisible light at the floor.
**White** reflects lots of light back, and **black** soaks it up. So the robot can tell when a sensor is over the line.

There are only **4 possibilities**, and the `Tracking state is…` block checks each one:

| Left sensor | Right sensor | Where's the line? | What to do |
|---|---|---|---|
| ⬛ on line | ⬛ on line | Right under us | Go **straight** |
| ⬛ on line | ⬜ off | To the **left** | Steer **left** (left wheel slow, right wheel fast) |
| ⬜ off | ⬛ on line | To the **right** | Steer **right** (left wheel fast, right wheel slow) |
| ⬜ off | ⬜ off | Lost it! 😱 | Turn the way we **last** turned to find it again |

> 💡 The little blue LEDs on the bottom light up when a sensor sees the line. Use them to check your track!

## Build a track
- Use **black electrical tape** (about 2 cm wide) on **white poster board** or a light, smooth floor.
- Start with a big oval. Keep curves gentle, wider than a dinner plate.
- Avoid shiny tape and dark or patterned floors.

## Steps
1. Variables: `running`, `fast` (40), `slow` (5), `lastTurn`.
2. Buttons A/B set `running` to true/false (B also stops the car).
3. In **forever**, inside `if running`, build an **if / else if / else if / else** with the 4 cases from the table.
4. In the steer-left case, `set lastTurn to 0`. In the steer-right case, `set lastTurn to 1`.
5. In the "lost" case: if `lastTurn = 0`, spin left (`-20, 30`), else spin right (`30, -20`).
6. Put it on the line and press A!

## Tuning tips 🔧
- Flying off curves? **Lower `fast`.**
- Wobbling a lot on straight parts? **Raise `slow`** a little (try 10–15).
- Stuck turning in circles? Your track might have a sharp corner. Smooth it out, or slow down.

## ⭐ Challenges
- ⭐ Time a lap with a stopwatch. Tune for the fastest lap that never leaves the line.
- ⭐⭐ Add a tighter S-curve to the track.
- ⭐⭐⭐ Add a **finish line**: a wide black bar the robot crosses. Can you make it stop there?
  (Hint: you'll need to tell "both on line" at a crossing apart from a normal straight… try using time!)

**Compare with:** [`main.ts`](main.ts)
