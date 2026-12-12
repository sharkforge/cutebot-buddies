# 🛟 Troubleshooting: "My robot won't…"

**Always try these first:** 🔋 fresh batteries · 🔛 power switch ON · ⬇️ code downloaded *again*

| Problem | Try this |
|---|---|
| **The CuteBot blocks are missing** | Every new project needs the extension: **Extensions → search `cutebot`**. |
| **Download doesn't work** | Use **Chrome or Edge**. Try a different USB cable (some only charge). Click **⋯ → Connect device** to pair again. |
| **micro:bit shows a sad face and a number** | That's an error code. Usually it's a code problem. Undo your last change and download again. |
| **Robot doesn't move at all** | Is the power switch ON? Is the micro:bit pushed all the way in, LEDs facing forward? Is the speed above about 15%? |
| **Robot moves in the simulator but not for real** | The simulator can't drive real wheels. Download it and test on the floor! |
| **Robot curves when it should go straight** | Motors are never exactly the same. Adjust one side: `motors(50, 46)`. |
| **Turns are too far or not far enough** | Tune your turn time (Lesson 3). It changes with speed, batteries, and floor type. |
| **Distance always says 0** | Nothing in range, or the object is soft or angled. Point it at a flat, hard box 10–50 cm away. |
| **Robot stops for no reason** | It might "see" the floor, a table leg, or a wall. Test the sensor with `show number`. |
| **Line follower spins in circles** | The sensors may not see your line. Check the small blue lights under the robot over black tape. Try matte (not shiny) tape and a lighter floor. Lower the speed. |
| **Line follower flies off curves** | Lower `fast`. Make the curve gentler. |
| **It worked yesterday!** | Batteries got weaker, or you're on a different floor. Re-tune your numbers. |
| **Another robot is moving when I press my remote** | Same radio group! Each team needs a different `radio set group` number. |
| **Code switched to JavaScript and won't go back to Blocks** | Something in the text isn't a block. Undo (Ctrl+Z) until the Blocks button works again. |

## 🐞 Debugging like an engineer
1. **Reproduce it:** Can you make the bug happen again?
2. **Make the robot tell you what it's thinking:** Show a number or icon, or change the headlight color in each `if` branch.
3. **Change one thing at a time**, then test again.
4. **Rubber duck it:** Explain your code out loud to a buddy (or a rubber duck 🦆), one block at a time.
5. **Write down what worked** in your robot logbook.
