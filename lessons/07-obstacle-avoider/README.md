# Lesson 7: Obstacle Avoider 🧱↩️

**Mission:** Build an **autonomous** robot that drives around a room without crashing, all by itself!

## You'll learn
- **Algorithms**: a step-by-step plan to solve a problem
- **forever + if**: checking the sensor again and again, super fast
- **Randomness**: `pick random true or false` (Math category)
- **and**: two conditions that must *both* be true

## Step 0: Draw it first! ✏️
On paper, draw a flowchart:

```
      ┌──────────────┐
      │ Read distance│◄──────────────┐
      └──────┬───────┘               │
             ▼                       │
   Is something closer than 15 cm?   │
        │ yes            │ no        │
        ▼                ▼           │
  Stop, back up,    Drive forward ───┘
  turn left/right ───────────────────┘
```

## Steps
1. Make variables: `running`, `distance`, `dodges`.
2. Make a function **`dodge`**: stop → red lights → back up 0.4 s → turn left **or** right (random) → green lights.
3. **Button A**: `set running to true`. **Button B**: `set running to false`, stop, then show `dodges`.
4. In **forever**:
   - `if running then`
     - set `distance` to the sensor reading
     - `if distance > 0 and distance < 15 then` call `dodge` and add 1 to `dodges`
     - `else` drive forward at 40/40
5. Build an "arena" with boxes and let it loose! 🏟️

> Why `distance > 0`? Remember from Lesson 6: **0 means nothing was seen**.

## ⭐ Challenges
- ⭐ Play a different sound for left and right turns.
- ⭐⭐ Escape a cardboard box "room" with one exit.
- ⭐⭐⭐ Instead of a random turn, make it turn toward the side that's **more open**. Spin, measure, compare!

**Compare with:** [`main.ts`](main.ts)
