# Lesson 1: Hello, micro:bit! 👋

**Mission:** Meet the robot's *brain* before we give it wheels.

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/01-hello-microbit
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

## You'll learn
- How to use the MakeCode editor and simulator
- The difference between **`on start`** (runs once) and **`forever`** (runs again and again)
- **Events**: code that runs *when something happens*, like a button press

## Steps
1. Open https://makecode.microbit.org/#editor → **New Project** → name it `hello-yourname`.
2. From **Basic**, drag **`show icon`** into **`on start`** and pick 😀.
3. From **Input**, drag **`on button A pressed`** onto the workspace.
   Put a **`show icon ❤️`** inside it.
4. Add **`on button B pressed`** with **`show string "CUTEBOT"`**. Change it to your name!
5. Click the buttons on the **simulator** to test.
6. Plug in your micro:bit and click **Download**. Press the real buttons!

## Try it
- What happens if you put `show icon` in **forever** instead of **on start**?
- Add **`on shake`** (Input) with **`show number (pick random 1 to 6)`** to make a dice. 🎲

## ⭐ Challenges
- ⭐ Make an animation: 3 icons in a row inside **forever**.
- ⭐⭐ Button A+B plays a song (**Music** category).
- ⭐⭐⭐ Make a "reaction game": show a ❤️ after a random wait, then see who presses first!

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
    show icon [❤️ heart]

on button [B] pressed
    show string ["CUTEBOT"]

on button [A+B] pressed
    play tone [Middle C] for [1/2 beat]
    play tone [Middle E] for [1/2 beat]
    play tone [Middle G] for [1/2 beat]
    play tone [High C] for [1 beat]

on [shake]
    show number ( pick random [1] to [6] )
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `on start`, `show icon`, `show string`, `show number` | 🔵 Basic |
| `on button pressed`, `on shake` | 🟣 Input |
| `play tone` | 🟠 Music |
| `pick random` | 🟪 Math |

**Compare with:** [`main.ts`](main.ts)
