# Lesson 1: Hello, micro:bit! 👋

**Mission:** Meet the robot's *brain* before we give it wheels.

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

**Compare with:** [`main.ts`](main.ts)
