# Lesson 6: Robot Eyes 👀

**Mission:** Use the ultrasonic sensor so your robot **stops before it hits a wall**.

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

**Compare with:** [`main.ts`](main.ts)
