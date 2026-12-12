# Lesson 2: First Drive 🚗

**Mission:** Make your Cutebot move for the very first time!

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/02-first-drive
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- How to add the **Cutebot extension**
- **Sequence**: the robot does blocks in order, top to bottom
- Timed moves: speed (%) and time (seconds)

## Before you start
- Put 3 AAA batteries in the Cutebot. Slide the micro:bit into the slot **with the LEDs facing forward**.
- New project → **Extensions** → search `cutebot` → click it. A green **CuteBot** category appears.

## Steps
1. Drag **`on button A pressed`** onto the workspace.
2. From **CuteBot**, put **`Go forward at speed 50% for 1 seconds`** inside it.
3. Download, put the robot **on the floor**, switch it ON, and press **A**. 🎉
4. Add more moves under the first one: **backward**, **left**, **right**.
5. Add **`Set LED headlights ALL color 🟩`** before driving forward, and 🟥 before going backward.
6. Make **button B** do **`Stop car immediately`**. That's your emergency stop.

> 💡 To light just one side, pick `Left_RGB` or `Right_RGB` in the headlight dropdown.

## Think about it
- What happens if you **swap** the forward and backward blocks?
- What happens at speed 100? At speed 10? (Very slow speeds might not move at all. Why?)

## ⭐ Challenges
- ⭐ Drive out 1 second and come back to the exact same spot.
- ⭐⭐ Make the robot "dance": forward, spin, back, spin, with lights changing each move.
- ⭐⭐⭐ Drive around a chair and come back. Plan it on paper first!

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    show icon [😀 happy]

on button [A] pressed
    Set LED headlights [ALL] color [🟩 green]
    Go [Forward] at speed [50] % for [1] seconds
    Set LED headlights [ALL] color [🟥 red]
    Go [Backward] at speed [50] % for [1] seconds
    Turn off all LED headlights
    Set LED headlights [Left_RGB] color [🟨 yellow]
    Go [Left] at speed [50] % for [0.5] seconds
    Turn off all LED headlights
    Set LED headlights [Right_RGB] color [🟨 yellow]
    Go [Right] at speed [50] % for [0.5] seconds
    Turn off all LED headlights
    show icon [✔️ yes]

on button [B] pressed
    Stop car immediately
    Turn off all LED headlights
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `Go … at speed … for … seconds`, `Set LED headlights`, `Turn off all LED headlights`, `Stop car immediately` | 🟢 CuteBot |
| `on button pressed` | 🟣 Input |
| `on start`, `show icon` | 🔵 Basic |

**Compare with:** [`main.ts`](main.ts)
