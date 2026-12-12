# Lesson 9: Smart Robot 🧠

**Mission:** Combine line following **and** obstacle dodging. Your robot needs to decide which job to do at each moment.

## The big idea: modes (a "state machine")
Your robot is always in exactly **one mode**. Certain events make it **switch** to another mode.
A traffic light works the same way: it's always green, yellow, *or* red, never two at once.

```
              press A                  obstacle < 12 cm
  ┌─────────┐ ───────► ┌──────────┐ ─────────────────► ┌─────────┐
  │ STOPPED │          │  FOLLOW  │                    │  DODGE  │
  │  (0)    │ ◄─────── │   (1)    │                    │   (2)   │
  └─────────┘ press B  └──────────┘                    └────┬────┘
                             ▲                              │ done driving around
                             │      line found         ┌────▼────┐
                             └──────────────────────── │ SEARCH  │
                                                       │   (3)   │
                                                       └─────────┘
```

We store the mode in a variable called `mode`. Each mode gets its own headlight color,
so you can **see** what the robot is thinking: 🟢 follow, 🔴 dodge, 🔵 search.

## Steps
1. Start from your Lesson 8 line follower. Move the line-following `if` blocks into a function called **`followLine`**.
2. Make a variable `mode`, plus a function **`setMode(newMode)`** that sets `mode`, shows the number, and changes the headlight color.
3. Make **`dodgeObstacle`**: right turn → forward → left turn → forward (past the obstacle) → left turn → `setMode(SEARCH)`.
4. Make **`searchForLine`**: creep forward until a sensor sees the line, turn right onto it, then `setMode(FOLLOW)`.
5. In **forever**:
   - `if mode = FOLLOW`: check the distance. If it's too close → `setMode(DODGE)`, else → `followLine`
   - `else if mode = DODGE` → `dodgeObstacle`
   - `else if mode = SEARCH` → `searchForLine`
6. Test on a straight line with a box sitting **on** the line. 📦

## Tuning tips 🔧
- The dodge path depends on **how big the obstacle is**. Change the forward times in `dodgeObstacle`.
- If it dodges too late, raise `tooClose`. If it dodges things that aren't there, lower it.

## Think about it
- Why do we check for obstacles **before** following the line? (**Priority**: safety first!)
- What new mode might the obstacle course need?

## ⭐ Challenges
- ⭐ Play a different sound each time the mode changes.
- ⭐⭐ Add a **FINISHED** mode: stop and do a victory dance at the end of the course.
- ⭐⭐⭐ Make the robot dodge **left** or **right**, depending on which side has more room.

**Compare with:** [`main.ts`](main.ts)
