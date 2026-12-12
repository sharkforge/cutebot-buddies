// Lesson 10: Radio Remote (ROBOT micro:bit, the one in the Cutebot)
// ⚠️ Change the radio group to your TEAM'S number. It must match the controller!

let throttle = 0
let steer = 0
let lastMessage = 0

radio.setGroup(7)
basic.showString("R")

radio.onReceivedValue(function (name, value) {
    lastMessage = input.runningTime()
    if (name == "t") {
        throttle = value
    } else if (name == "s") {
        steer = value
    }
})

radio.onReceivedString(function (receivedString) {
    if (receivedString == "honk") {
        music.playTone(523, music.beat(BeatFraction.Quarter))
    }
})

basic.forever(function () {
    // Safety: if we haven't heard from the controller for half a second, stop!
    if (input.runningTime() - lastMessage > 500) {
        cuteBot.stopcar()
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
    } else if (throttle == 0) {
        // Not driving: tilt spins in place
        cuteBot.motors(steer, 0 - steer)
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x0000ff)
    } else {
        // Driving: tilt adds to one wheel and subtracts from the other
        cuteBot.motors(throttle + steer, throttle - steer)
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    }
    basic.pause(20)
})
