# Lesson 3: Shapes and Loops 🔁

**Mission:** Drive a perfect square without copying the same blocks 4 times.

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/03-shapes-and-loops
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- **Loops**: `repeat 4 times` (in the **Loops** category)
- **Tuning** (calibrating): changing a number until the robot does what you want

## Steps
1. Drive **one side** of a square: `Go forward at speed 50% for 1 seconds`.
2. Turn **right** for about **0.5** seconds.
3. You need that 4 times. Instead of copying, wrap both blocks in **`repeat 4 times`**.
4. Download and test. Did it come back to the start?
5. **Tune it!** If the corners turn too far, make the turn time smaller. If they don't turn far enough, make it bigger.
   Try 0.4, 0.45, 0.5… Write your best number in your **robot logbook**. You'll need it later!

> 💡 Put a piece of tape on the floor where you start. It makes testing much easier.

## Think about it
- Why is a loop better than copying the blocks 4 times? (Hint: how many numbers do you change when tuning?)
- Does the square still work at a different speed?

## ⭐ Challenges
- ⭐ Triangle: 3 sides, and turns of 120° (a bit more than your 90° time).
- ⭐⭐ Zig-zag down the hallway: forward, left, forward, right… using a loop.
- ⭐⭐⭐ A 5-pointed star! (Turns of 144°)

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [turnTime] to [0.45]
    set [sideTime] to [1]
    show icon [😀 happy]

on button [A] pressed
    repeat [4] times
        Go [Forward] at speed [50] % for ( sideTime ) seconds
        Go [Right] at speed [50] % for ( turnTime ) seconds
    show icon [◻️ square]

on button [B] pressed
    repeat [3] times
        Go [Forward] at speed [50] % for ( sideTime ) seconds
        Go [Right] at speed [50] % for ( ( turnTime ) × [1.33] ) seconds
    show icon [🔺 triangle]
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `set … to`, the `turnTime` and `sideTime` bubbles | 🔴 Variables (click **Make a Variable…** first) |
| `repeat … times` | 🟢 Loops |
| `( ) × ( )` | 🟪 Math |
| `Go … at speed … for … seconds` | 🟢 CuteBot |
| `on button pressed` | 🟣 Input |
| `show icon` | 🔵 Basic |

**Compare with:** [`main.ts`](main.ts)
