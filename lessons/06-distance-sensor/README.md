# Lesson 6: Robot Eyes 👀

**Mission:** Use the ultrasonic sensor so your robot **stops before it hits a wall**.

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/06-distance-sensor
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

The two silver "eyes" on the front work like a bat. One eye sends out a sound
too high for us to hear, and the other listens for the echo. The longer the echo
takes, the farther away the object is.

## You'll learn
- How to read a **sensor**: `HC-SR04 Sonar unit cm`
- **Conditionals**: `if … then … else`
- **Comparisons**: `<` (less than) and `>` (greater than)

## Part 1: See the numbers
1. In **forever**: `show number (HC-SR04 Sonar unit cm)`.
2. Download. Move your hand closer and farther from the sensor. Watch the numbers change!
3. Point it at the ceiling, far away. What number do you see? (Probably **0**.)

> ⚠️ **Important:** When the sensor can't hear an echo (the object is too far, too soft, or at an angle),
> it says **0**. Your code should treat 0 as "nothing there", **not** "touching"!

## Part 2: Stop before the wall
1. Make a variable `distance`. In **forever**, set it to the sensor reading.
2. `if distance = 0 then set distance to 999` (that's the "nothing there" fix).
3. `if distance < 15 then` stop + red lights, `else` drive forward + green lights.
4. Test it with a box or a book as the wall. 📦

## Think about it
- What's the **condition** for "too close"?
- What happens if the robot is going really fast? Does it still stop in time?

## ⭐ Challenges
- ⭐ Add a yellow "slow down" zone between 15 and 30 cm (use **else if**).
- ⭐⭐ Parking sensor: beep faster as you get closer.
- ⭐⭐⭐ "Shy robot": if something comes toward it, it backs away.

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [distance] to [0]
    set [driving] to [false]
    set [stopDistance] to [15]
    show icon [😀 happy]

on button [A] pressed
    set [driving] to [true]

on button [B] pressed
    set [driving] to [false]
    Stop car immediately

forever
    set [distance] to ( HC-SR04 Sonar unit [cm] )
    if < ( distance ) = [0] > then
        set [distance] to [999]
    if < ( distance ) < ( stopDistance ) > then
        Set LED headlights [ALL] color [🟥 red]
        Stop car immediately
        set [driving] to [false]
        show icon [❌ no]
    else if < ( distance ) < ( ( stopDistance ) × [2] ) > then
        Set LED headlights [ALL] color [🟨 yellow]
        if ( driving ) then
            Set left wheel speed [20] % right wheel speed [20] %
    else
        Set LED headlights [ALL] color [🟩 green]
        if ( driving ) then
            Set left wheel speed [40] % right wheel speed [40] %
    pause (ms) [50]
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `HC-SR04 Sonar unit`, car and headlight blocks | 🟢 CuteBot |
| `set … to`, variable bubbles | 🔴 Variables |
| `if … then … else`, `=`, `<`, `true`, `false` | 🔷 Logic. Click the ➕ on an `if` block to add `else if` and `else`. |
| `( ) × ( )` | 🟪 Math |
| `forever`, `pause (ms)`, `show icon` | 🔵 Basic |
| `on button pressed` | 🟣 Input |

**Compare with:** [`main.ts`](main.ts)
