# Lesson 4: Speed and Variables 🎚️

**Mission:** Control each wheel on its own, and use a **variable** to remember the speed.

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

**Compare with:** [`main.ts`](main.ts)
