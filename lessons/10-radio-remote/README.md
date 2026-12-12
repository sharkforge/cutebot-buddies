# Lesson 10 (Bonus): Radio Remote 📡

**Mission:** Drive your Cutebot with a **second micro:bit** as a remote control.
It's great for fun, and for rescuing your robot during practice!

> 📥 **Open these in MakeCode:** this lesson has **two** projects, one for each micro:bit.
> On the [MakeCode home screen](https://makecode.microbit.org/), click **Import → Import URL…** (*not* New Project) and paste one of these:
>
> | Project | URL |
> |---|---|
> | 🎮 Controller (in your hand) | `https://github.com/sharkforge/cutebot-buddies/lessons/10-radio-remote/controller` |
> | 🚗 Robot (in the Cutebot) | `https://github.com/sharkforge/cutebot-buddies/lessons/10-radio-remote/robot` |

## You'll learn
- **Radio**: micro:bits can send messages to each other without wires
- **Sender** (controller) vs **receiver** (robot)
- The **accelerometer**: the micro:bit can tell how it's tilted

## You need
- **Two** micro:bits: one in the robot, and one in your hand with a battery pack
- **Two** MakeCode projects: `remote-controller` and `remote-robot`

## ⚠️ Pick your team's radio group!
Every team must use a **different** number in `radio set group`, from 1 to 255.
If two teams use the same number, you'll drive each other's robots. 😅
**Write your number in your logbook.**

## Steps: controller (in your hand)
1. New project `remote-controller`. In **on start**: `radio set group (your number)`.
2. In **forever**:
   - Make `steer` = `map (acceleration x) from -1023..1023 to -40..40`
   - If **A** is pressed, `throttle = 50`. Else if **B**, `throttle = -50`. Else `throttle = 0`.
   - `radio send value "t" = throttle` and `radio send value "s" = steer`
3. **On shake**: `radio send string "honk"`.

## Steps: robot (in the Cutebot)
1. New project `remote-robot` + the **cutebot extension**. Same `radio set group`!
2. **On radio received name, value**: if name = "t" set `throttle`, if name = "s" set `steer`.
3. **Forever**: `Set left wheel speed (throttle + steer) right wheel speed (throttle - steer)`.
4. **Safety:** if no message arrives for 0.5 seconds, stop. (What if the controller's battery dies?)

## ⭐ Challenges
- ⭐ Change the headlight color with a button on the controller.
- ⭐⭐ "Turbo" button (A+B) for full speed.
- ⭐⭐⭐ Robot sends its distance reading back, and the controller shows it or beeps when close.

## 🧩 The finished blocks

These are the same programs as the JavaScript in [`controller/main.ts`](controller/main.ts) and [`robot/main.ts`](robot/main.ts), written out block by block. **Build each one in its own project.**

> **How to read this:** Each block that sits **un-indented** is its own block on the workspace.
> Blocks that are **indented** go *inside* the block above them.
> `[ ]` is a dropdown, number, or text you set. `( )` is a round or pointy block you drop into a slot.
> For colors, pick the closest swatch in the color picker.

### 🎮 Controller project (`remote-controller`)

```text
on start
    set [throttle] to [0]
    set [steer] to [0]
    radio set group [7]
    show string ["C"]

forever
    set [steer] to ( map ( acceleration (mg) [x] ) from low [-1023] high [1023] to low [-40] high [40] )
    if < button [A] is pressed > then
        set [throttle] to [50]
    else if < button [B] is pressed > then
        set [throttle] to [-50]
    else
        set [throttle] to [0]
    radio send value ["t"] = ( throttle )
    radio send value ["s"] = ( steer )
    pause (ms) [50]

on [shake]
    radio send string ["honk"]
```

### 🚗 Robot project (`remote-robot`, needs the **cutebot** extension)

```text
on start
    set [throttle] to [0]
    set [steer] to [0]
    set [lastMessage] to [0]
    radio set group [7]
    show string ["R"]

on radio received ( name ) ( value )
    set [lastMessage] to ( running time (ms) )
    if < ( name ) = ["t"] > then
        set [throttle] to ( value )
    else if < ( name ) = ["s"] > then
        set [steer] to ( value )

on radio received ( receivedString )
    if < ( receivedString ) = ["honk"] > then
        play tone [High C] for [1/4 beat]

forever
    if < ( ( running time (ms) ) − ( lastMessage ) ) > [500] > then
        Stop car immediately
        Set LED headlights [ALL] color [🟥 red]
    else if < ( throttle ) = [0] > then
        Set left wheel speed ( steer ) % right wheel speed ( [0] − ( steer ) ) %
        Set LED headlights [ALL] color [🟦 blue]
    else
        Set left wheel speed ( ( throttle ) + ( steer ) ) % right wheel speed ( ( throttle ) − ( steer ) ) %
        Set LED headlights [ALL] color [🟩 green]
    pause (ms) [20]
```

> ⚠️ **Two different "on radio received" blocks!** One gives you `name` and `value` (for numbers).
> The other gives you `receivedString` (for words). You need both.

**Where to find these blocks**

| Block | Category |
|---|---|
| `radio set group`, `radio send value`, `radio send string`, `on radio received` | 🩷 Radio |
| `map`, `+`, `−` | 🟪 Math |
| `acceleration (mg)`, `button … is pressed`, `running time (ms)`, `on shake` | 🟣 Input (`running time` is under **… more**) |
| `if … else if … else`, `=`, `>` | 🔷 Logic |
| `set … to`, variable bubbles | 🔴 Variables |
| `play tone` | 🟠 Music |
| Car and headlight blocks | 🟢 CuteBot |
| `forever`, `pause (ms)`, `show string` | 🔵 Basic |

**Compare with:** [`controller/main.ts`](controller/main.ts) and [`robot/main.ts`](robot/main.ts)
