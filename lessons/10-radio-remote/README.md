# Lesson 10 (Bonus): Radio Remote 📡

**Mission:** Drive your Cutebot with a **second micro:bit** as a remote control.
It's great for fun, and for rescuing your robot during practice!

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

**Compare with:** [`controller.ts`](controller.ts) and [`robot.ts`](robot.ts)
