// Lesson 8: Line Follower
// The robot follows a black tape line on a white floor.
// A: start   B: stop
//
// The two line sensors underneath tell us 4 possible things:
//   both on line       -> go straight
//   only LEFT on line  -> the line is to the left, so steer left
//   only RIGHT on line -> the line is to the right, so steer right
//   both off line      -> lost! keep turning the way we last turned

let running = false
let fast = 40   // 🔧 speed of the outside wheel
let slow = 5    // 🔧 speed of the inside wheel when steering
let lastTurn = 0 // 0 = left, 1 = right

input.onButtonPressed(Button.A, function () {
    running = true
    basic.showArrow(ArrowNames.North)
})

input.onButtonPressed(Button.B, function () {
    running = false
    cuteBot.stopcar()
    cuteBot.closeheadlights()
    basic.showIcon(IconNames.Asleep)
})

basic.forever(function () {
    if (running) {
        if (cuteBot.tracking(cuteBot.TrackingState.L_R_line)) {
            // Both sensors see the line: straight ahead!
            cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
            cuteBot.motors(fast, fast)
        } else if (cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)) {
            // Only the left sees the line: steer left
            cuteBot.closeheadlights()
            cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0xffff00)
            cuteBot.motors(slow, fast)
            lastTurn = 0
        } else if (cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)) {
            // Only the right sees the line: steer right
            cuteBot.closeheadlights()
            cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0xffff00)
            cuteBot.motors(fast, slow)
            lastTurn = 1
        } else {
            // Lost the line: spin the way we were last turning to find it again
            cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
            if (lastTurn == 0) {
                cuteBot.motors(-20, 30)
            } else {
                cuteBot.motors(30, -20)
            }
        }
    }
})

basic.showIcon(IconNames.Asleep)
