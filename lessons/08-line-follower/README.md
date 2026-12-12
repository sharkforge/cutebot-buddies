# Lesson 8: Line Follower 〰️

**Mission:** Make your robot follow a black line on the floor. This is the #1 skill for the obstacle course!

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/08-line-follower
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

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

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [running] to [false]
    set [fast] to [40]
    set [slow] to [5]
    set [lastTurn] to [0]
    show icon [😴 asleep]

on button [A] pressed
    set [running] to [true]
    show arrow [North]

on button [B] pressed
    set [running] to [false]
    Stop car immediately
    Turn off all LED headlights
    show icon [😴 asleep]

forever
    if ( running ) then
        if < Tracking state is [● ●] > then
            Set LED headlights [ALL] color [🟩 green]
            Set left wheel speed ( fast ) % right wheel speed ( fast ) %
        else if < Tracking state is [● ◌] > then
            Turn off all LED headlights
            Set LED headlights [Left_RGB] color [🟨 yellow]
            Set left wheel speed ( slow ) % right wheel speed ( fast ) %
            set [lastTurn] to [0]
        else if < Tracking state is [◌ ●] > then
            Turn off all LED headlights
            Set LED headlights [Right_RGB] color [🟨 yellow]
            Set left wheel speed ( fast ) % right wheel speed ( slow ) %
            set [lastTurn] to [1]
        else
            Set LED headlights [ALL] color [🟥 red]
            if < ( lastTurn ) = [0] > then
                Set left wheel speed [-20] % right wheel speed [30] %
            else
                Set left wheel speed [30] % right wheel speed [-20] %
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `Tracking state is` | 🟢 CuteBot. In the dropdown, **●** means *on the line* and **◌** means *off the line* (left sensor first). |
| Wheel and headlight blocks | 🟢 CuteBot |
| `if … then … else if … else`, `=` | 🔷 Logic. Click the ➕ on the `if` block to add more branches. |
| `set … to`, variable bubbles | 🔴 Variables |
| `forever`, `show arrow`, `show icon` | 🔵 Basic |
| `on button pressed` | 🟣 Input |

**Compare with:** [`main.ts`](main.ts)
