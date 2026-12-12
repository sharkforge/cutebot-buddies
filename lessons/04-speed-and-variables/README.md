# Lesson 4: Speed and Variables 🎚️

**Mission:** Control each wheel on its own, and use a **variable** to remember the speed.

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/04-speed-and-variables
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- **`Set left wheel speed __% right wheel speed __%`**: each wheel goes from **-100** (full backward) to **100** (full forward)
- How different wheel speeds make **curves** and **spins** (this is called *differential drive*)
- **Variables**: a labeled box that stores a number you can change

## Part 1: Wheel experiments
Use `Set left wheel speed` + `pause (ms) 1000` + `Stop car immediately`. Fill in the table:

| Left | Right | What did the robot do? |
|---|---|---|
| 50 | 50 | |
| 50 | 20 | |
| 20 | 50 | |
| 50 | -50 | |
| -50 | -50 | |
| 50 | 0 | |

## Part 2: A speed variable
1. **Variables → Make a Variable…** → name it `speed`.
2. In **on start**: `set speed to 30`, then `show number speed`.
3. **Button A**: `change speed by 10`, then `show number speed`.
4. **Button B**: `change speed by -10`, then `show number speed`.
5. **Button A+B**: `Set left wheel speed (speed) right wheel speed (speed)`, pause 1000, stop.
6. ⚠️ Add an `if` so speed can't go above 100 or below 0.

## ⭐ Challenges
- ⭐ Drive a big circle and come back to the start.
- ⭐⭐ Figure 8!
- ⭐⭐⭐ "Smooth start": use a loop to speed up from 0 to 60, 10 at a time.

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [speed] to [30]
    show number ( speed )

on button [A] pressed
    change [speed] by [10]
    if < ( speed ) > [100] > then
        set [speed] to [100]
    show number ( speed )

on button [B] pressed
    change [speed] by [-10]
    if < ( speed ) < [0] > then
        set [speed] to [0]
    show number ( speed )

on button [A+B] pressed
    Set left wheel speed ( speed ) % right wheel speed ( speed ) %
    pause (ms) [1000]
    Stop car immediately

on [shake]
    Set left wheel speed [50] % right wheel speed [20] %
    pause (ms) [1500]
    Set left wheel speed [20] % right wheel speed [50] %
    pause (ms) [1500]
    Set left wheel speed [50] % right wheel speed [-50] %
    pause (ms) [1000]
    Stop car immediately
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `set … to`, `change … by`, the `speed` bubble | 🔴 Variables |
| `if … then`, `<`, `>` comparisons | 🔷 Logic |
| `Set left wheel speed … right wheel speed`, `Stop car immediately` | 🟢 CuteBot |
| `on button pressed`, `on shake` | 🟣 Input |
| `show number`, `pause (ms)` | 🔵 Basic |

**Compare with:** [`main.ts`](main.ts)
