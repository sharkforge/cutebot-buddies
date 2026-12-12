// Lesson 6: Robot Eyes (ultrasonic distance sensor)
// The robot drives forward and stops before it hits a wall.
// Lights: green = far, yellow = getting close, red = too close!
// A: start driving   B: stop

let distance = 0
let driving = false
let stopDistance = 15 // cm. 🔧 Tune this!

input.onButtonPressed(Button.A, function () {
    driving = true
})

input.onButtonPressed(Button.B, function () {
    driving = false
    cuteBot.stopcar()
})

basic.forever(function () {
    distance = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)

    // ⚠️ The sensor says 0 when it sees NOTHING (too far away).
    // So treat 0 as "really far".
    if (distance == 0) {
        distance = 999
    }

    if (distance < stopDistance) {
        // Too close: stop!
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
        cuteBot.stopcar()
        driving = false
        basic.showIcon(IconNames.No)
    } else if (distance < stopDistance * 2) {
        // Getting close: slow down
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xffff00)
        if (driving) {
            cuteBot.motors(20, 20)
        }
    } else {
        // Far away: cruise
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
        if (driving) {
            cuteBot.motors(40, 40)
        }
    }
    basic.pause(50)
})

basic.showIcon(IconNames.Happy)
