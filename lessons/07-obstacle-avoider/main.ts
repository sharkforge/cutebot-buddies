// Lesson 7: Obstacle Avoider
// The robot wanders by itself. When something is in the way,
// it stops, backs up, turns a random direction, and keeps going!
// A: start   B: stop and show how many obstacles were dodged

let running = false
let distance = 0
let dodges = 0
let tooClose = 15 // cm. 🔧 Tune this!

function dodge () {
    dodges = dodges + 1
    cuteBot.stopcar()
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
    music.playTone(220, music.beat(BeatFraction.Eighth))
    // Back up a little
    cuteBot.moveTime(cuteBot.Direction.backward, 40, 0.4)
    // Flip a coin: turn left or right
    if (Math.randomBoolean()) {
        cuteBot.moveTime(cuteBot.Direction.left, 50, 0.4)
    } else {
        cuteBot.moveTime(cuteBot.Direction.right, 50, 0.4)
    }
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
}

input.onButtonPressed(Button.A, function () {
    dodges = 0
    running = true
    basic.showIcon(IconNames.Happy)
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
})

input.onButtonPressed(Button.B, function () {
    running = false
    cuteBot.stopcar()
    cuteBot.closeheadlights()
    basic.showNumber(dodges)
})

basic.forever(function () {
    if (running) {
        distance = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)
        if (distance > 0 && distance < tooClose) {
            dodge()
        } else {
            cuteBot.motors(40, 40)
        }
    }
    basic.pause(30)
})

basic.showIcon(IconNames.Asleep)
