# Lesson 7: Obstacle Avoider 🧱↩️

**Mission:** Build an **autonomous** robot that drives around a room without crashing, all by itself!

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/07-obstacle-avoider
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- **Algorithms**: a step-by-step plan to solve a problem
- **forever + if**: checking the sensor again and again, super fast
- **Randomness**: `pick random true or false` (Math category)
- **and**: two conditions that must *both* be true

## Step 0: Draw it first! ✏️
On paper, draw a flowchart:

```
      ┌──────────────┐
      │ Read distance│◄──────────────┐
      └──────┬───────┘               │
             ▼                       │
   Is something closer than 15 cm?   │
        │ yes            │ no        │
        ▼                ▼           │
  Stop, back up,    Drive forward ───┘
  turn left/right ───────────────────┘
```

## Steps
1. Make variables: `running`, `distance`, `dodges`.
2. Make a function **`dodge`**: add 1 to `dodges` → stop → red lights → back up 0.4 s → turn left **or** right (random) → green lights.
3. **Button A**: `set running to true`. **Button B**: `set running to false`, stop, then show `dodges`.
4. In **forever**:
   - `if running then`
     - set `distance` to the sensor reading
     - `if distance > 0 and distance < 15 then` call `dodge`
     - `else` drive forward at 40/40
5. Build an "arena" with boxes and let it loose! 🏟️

> Why `distance > 0`? Remember from Lesson 6: **0 means nothing was seen**.

## ⭐ Challenges
- ⭐ Play a different sound for left and right turns.
- ⭐⭐ Escape a cardboard box "room" with one exit.
- ⭐⭐⭐ Instead of a random turn, make it turn toward the side that's **more open**. Spin, measure, compare!

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [running] to [false]
    set [distance] to [0]
    set [dodges] to [0]
    set [tooClose] to [15]
    show icon [😴 asleep]

function dodge
    change [dodges] by [1]
    Stop car immediately
    Set LED headlights [ALL] color [🟥 red]
    play tone [Low A] for [1/8 beat]
    Go [Backward] at speed [40] % for [0.4] seconds
    if ( pick random true or false ) then
        Go [Left] at speed [50] % for [0.4] seconds
    else
        Go [Right] at speed [50] % for [0.4] seconds
    Set LED headlights [ALL] color [🟩 green]

on button [A] pressed
    set [dodges] to [0]
    set [running] to [true]
    show icon [😀 happy]
    Set LED headlights [ALL] color [🟩 green]

on button [B] pressed
    set [running] to [false]
    Stop car immediately
    Turn off all LED headlights
    show number ( dodges )

forever
    if ( running ) then
        set [distance] to ( HC-SR04 Sonar unit [cm] )
        if < < ( distance ) > [0] > and < ( distance ) < ( tooClose ) > > then
            call dodge
        else
            Set left wheel speed [40] % right wheel speed [40] %
    pause (ms) [30]
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `function`, `call` | 🔵 Advanced → Functions |
| `pick random true or false` | 🟪 Math |
| `and`, `if … then … else`, `<`, `>` | 🔷 Logic |
| `play tone` | 🟠 Music |
| `set … to`, `change … by` | 🔴 Variables |
| Car, headlight, and sonar blocks | 🟢 CuteBot |
| `forever`, `pause (ms)`, `show icon`, `show number` | 🔵 Basic |

**Compare with:** [`main.ts`](main.ts)
