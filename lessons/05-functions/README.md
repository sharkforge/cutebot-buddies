# Lesson 5: Functions 🧱

**Mission:** Teach your robot new moves it can use again and again, like on course day!

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/05-functions
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- **Functions**: give a group of blocks a name, then use ("call") that name anywhere
- **Parameters**: a function can take an input, like *how many seconds* to drive

## Steps
1. Open **Advanced → Functions → Make a Function…** and name it `turnLeft90`.
2. Inside it, put your turn block with the **turn time from your logbook**.
3. Make `turnRight90` the same way.
4. Make `driveForward` and click **Add a parameter → Number** called `seconds`.
   Drag the `seconds` bubble into the time slot of `Go forward…`.
5. On **button A**, *call* your functions to drive an "L": forward, left, forward, right, forward.
6. Make a `victoryDance` function with spins and lights. Call it from **button B**.

## Think about it
- Your turns are a little off. How many places do you have to fix? (Only one: inside the function!)
- Which of these functions might help you on the obstacle course?

## ⭐ Challenges
- ⭐ A `celebrate` function with lights **and** music.
- ⭐⭐ `driveSquare(size)` that uses your other functions.
- ⭐⭐⭐ `turnDegrees(angle)`: figure out the math to turn any angle using your 90° time.

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [turnTime] to [0.45]
    show icon [😀 happy]

function turnLeft90
    Go [Left] at speed [50] % for ( turnTime ) seconds

function turnRight90
    Go [Right] at speed [50] % for ( turnTime ) seconds

function driveForward ( seconds )
    Set LED headlights [ALL] color [🟩 green]
    Go [Forward] at speed [50] % for ( seconds ) seconds
    Turn off all LED headlights

function victoryDance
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
    Turn off all LED headlights
    show icon [😀 happy]

on button [A] pressed
    call driveForward [1.5]
    call turnLeft90
    call driveForward [1]
    call turnRight90
    call driveForward [0.5]

on button [B] pressed
    call victoryDance
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `function`, `call` | 🔵 Advanced → Functions (click **Make a Function…**) |
| The `seconds` bubble | Drag it off the top of the `driveForward` function block |
| `set … to`, the `turnTime` bubble | 🔴 Variables |
| `repeat … times` | 🟢 Loops |
| All the green car and headlight blocks | 🟢 CuteBot |
| `on button pressed` | 🟣 Input |
| `pause (ms)`, `show icon` | 🔵 Basic |

**Compare with:** [`main.ts`](main.ts)
