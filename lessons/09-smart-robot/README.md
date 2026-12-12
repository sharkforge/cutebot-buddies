# Lesson 9: Smart Robot 🧠

**Mission:** Combine line following **and** obstacle dodging. Your robot needs to decide which job to do at each moment.

> 📥 **Open this lesson in MakeCode:** on the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste:
>
> ```
> https://github.com/sharkforge/cutebot-buddies/lessons/09-smart-robot
> ```
>
> It opens in **JavaScript** view. Click **Blocks** at the top to see the blocks. Try building it yourself first, and open the demo to compare or get unstuck!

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

## 🧩 The finished blocks

This is the same program as the JavaScript in [`main.ts`](main.ts), written out block by block.

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

```text
on start
    set [STOPPED] to [0]
    set [FOLLOW] to [1]
    set [DODGE] to [2]
    set [SEARCH] to [3]
    set [mode] to [0]
    set [distance] to [0]
    set [lastTurn] to [0]
    set [fast] to [40]
    set [slow] to [5]
    set [tooClose] to [12]
    set [turnTime] to [0.45]
    call setMode ( STOPPED )

function setMode ( newMode )
    set [mode] to ( newMode )
    show number ( mode )
    if < ( mode ) = ( STOPPED ) > then
        Stop car immediately
        Turn off all LED headlights
    else if < ( mode ) = ( FOLLOW ) > then
        Set LED headlights [ALL] color [🟩 green]
    else if < ( mode ) = ( DODGE ) > then
        Set LED headlights [ALL] color [🟥 red]
    else if < ( mode ) = ( SEARCH ) > then
        Set LED headlights [ALL] color [🟦 blue]

function followLine
    if < Tracking state is [● ●] > then
        Set left wheel speed ( fast ) % right wheel speed ( fast ) %
    else if < Tracking state is [● ◌] > then
        Set left wheel speed ( slow ) % right wheel speed ( fast ) %
        set [lastTurn] to [0]
    else if < Tracking state is [◌ ●] > then
        Set left wheel speed ( fast ) % right wheel speed ( slow ) %
        set [lastTurn] to [1]
    else
        if < ( lastTurn ) = [0] > then
            Set left wheel speed [-20] % right wheel speed [30] %
        else
            Set left wheel speed [30] % right wheel speed [-20] %

function dodgeObstacle
    Stop car immediately
    play tone [Middle A] for [1/8 beat]
    Go [Right] at speed [50] % for ( turnTime ) seconds
    Go [Forward] at speed [40] % for [0.8] seconds
    Go [Left] at speed [50] % for ( turnTime ) seconds
    Go [Forward] at speed [40] % for [1.2] seconds
    Go [Left] at speed [50] % for ( turnTime ) seconds
    call setMode ( SEARCH )

function searchForLine
    if < Tracking state is [◌ ◌] > then
        Set left wheel speed [25] % right wheel speed [25] %
    else
        Go [Right] at speed [40] % for ( ( turnTime ) × [0.8] ) seconds
        set [lastTurn] to [1]
        call setMode ( FOLLOW )

on button [A] pressed
    call setMode ( FOLLOW )

on button [B] pressed
    call setMode ( STOPPED )

forever
    if < ( mode ) = ( FOLLOW ) > then
        set [distance] to ( HC-SR04 Sonar unit [cm] )
        if < < ( distance ) > [0] > and < ( distance ) < ( tooClose ) > > then
            call setMode ( DODGE )
        else
            call followLine
    else if < ( mode ) = ( DODGE ) > then
        call dodgeObstacle
    else if < ( mode ) = ( SEARCH ) > then
        call searchForLine
```

**Where to find these blocks**

| Block | Category |
|---|---|
| `function`, `call`, the `newMode` bubble | 🔵 Advanced → Functions. For `setMode`, click **Add a parameter → Number** and name it `newMode`. |
| `set … to`, all the variable bubbles | 🔴 Variables |
| `if … else if … else`, `and`, `=`, `<`, `>` | 🔷 Logic |
| `( ) × ( )` | 🟪 Math |
| `play tone` | 🟠 Music |
| Car, headlight, tracking, and sonar blocks | 🟢 CuteBot |
| `forever`, `show number` | 🔵 Basic |
| `on button pressed` | 🟣 Input |

**Compare with:** [`main.ts`](main.ts)
