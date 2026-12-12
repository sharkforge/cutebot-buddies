# 🧾 Cutebot Block Cheat Sheet

Every block in the green **CuteBot** category, plus the JavaScript that matches it.
(Extension: [`elecfreaks/pxt-cutebot`](https://github.com/elecfreaks/pxt-cutebot) v6.2.6)

## 🚗 Moving

| Block | JavaScript | Notes |
|---|---|---|
| Go `Forward` at speed `50`% for `1` seconds | `cuteBot.moveTime(cuteBot.Direction.forward, 50, 1)` | Dropdown: `Forward`, `Backward`, `Left`, `Right`. Waits until done. |
| Set left wheel speed `50`% right wheel speed `50`% | `cuteBot.motors(50, 50)` | -100 to 100. Keeps going until you change it or stop. |
| Go straight at full speed | `cuteBot.forward()` | Keeps going until stopped |
| Reverse at full speed | `cuteBot.backforward()` | (Yes, it's spelled "backforward" in code!) |
| Turn left at full speed | `cuteBot.turnleft()` | |
| Turn right at full speed | `cuteBot.turnright()` | |
| Stop car immediately | `cuteBot.stopcar()` | Your best friend |

### Wheel speed recipes
| Want to… | Left | Right |
|---|---|---|
| Go straight | 50 | 50 |
| Curve right | 50 | 20 |
| Curve left | 20 | 50 |
| Spin right in place | 50 | -50 |
| Spin left in place | -50 | 50 |
| Back up | -50 | -50 |

## 💡 Headlights

| Block | JavaScript |
|---|---|
| Set LED headlights `ALL` color 🟥 | `cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)` |
| Set LED headlights `ALL` color R:`255` G:`0` B:`0` | `cuteBot.singleheadlights(cuteBot.RGBLights.ALL, 255, 0, 0)` |
| Turn off all LED headlights | `cuteBot.closeheadlights()` |

Dropdown choices: `Left_RGB`, `Right_RGB`, `ALL`.
⚠️ **The names are swapped in code:** the `Left_RGB` dropdown is `cuteBot.RGBLights.RGB_R`, and `Right_RGB` is `cuteBot.RGBLights.RGB_L`.
Colors in code: `0xff0000` red · `0x00ff00` green · `0x0000ff` blue · `0xffff00` yellow · `0xff00ff` purple · `0x00ffff` cyan · `0xffffff` white

## 👀 Distance sensor (ultrasonic)

| Block | JavaScript |
|---|---|
| HC-SR04 Sonar unit `cm` | `cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)` |

- Works from about **2 cm to 400 cm**.
- ⚠️ Gives **0** when it sees nothing. Check `distance > 0 && distance < 15`.

## 〰️ Line sensors

| Block | JavaScript | Means |
|---|---|---|
| Tracking state is `● ●` (both on line) | `cuteBot.tracking(cuteBot.TrackingState.L_R_line)` | Both sensors see black |
| Tracking state is `● ◌` (only left on line) | `cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)` | Only left sees black |
| Tracking state is `◌ ●` (only right on line) | `cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)` | Only right sees black |
| Tracking state is `◌ ◌` (both off line) | `cuteBot.tracking(cuteBot.TrackingState.L_R_unline)` | Neither sees black |
| `Left` line sensor `Found` | `cuteBot.trackSide(cuteBot.MbPins.Left, cuteBot.MbEvents.FindLine)` | Check one sensor |
| On `Left` line `Found` | `cuteBot.trackEvent(cuteBot.MbPins.Left, cuteBot.MbEvents.FindLine, function () {})` | Event when a sensor finds (`Found`) or loses (`Lost`) the line |

## 🦾 Extras

| Block | JavaScript | Notes |
|---|---|---|
| Set servo `S1` angle to `90`° | `cuteBot.setServo(cuteBot.ServoList.S1, 90)` | For a gripper or flag add-on |
| On IR receiving | `cuteBot.IR_callback(function (code) {})` | Needs the IR remote kit |
| IR Button `OK` is pressed | `cuteBot.IR_Button(cuteBot.IRButtons.OK)` | |

## 🧠 Handy micro:bit blocks

| Block | JavaScript |
|---|---|
| on button `A` pressed | `input.onButtonPressed(Button.A, function () {})` |
| forever | `basic.forever(function () {})` |
| pause (ms) `100` | `basic.pause(100)` |
| show number | `basic.showNumber(x)` |
| show icon | `basic.showIcon(IconNames.Happy)` |
| pick random `1` to `6` | `randint(1, 6)` |
| play tone | `music.playTone(262, music.beat(BeatFraction.Half))` |
| running time (ms) | `input.runningTime()` |
