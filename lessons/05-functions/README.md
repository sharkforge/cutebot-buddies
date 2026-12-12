# Lesson 5: Functions 🧱

**Mission:** Teach your robot new moves it can use again and again, like on course day!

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

**Compare with:** [`main.ts`](main.ts)
