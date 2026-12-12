// Lesson 5: Functions
// Make your own blocks! Fix a turn ONCE and every place that uses it gets fixed.
// A: drive an L-shaped path   B: victory dance

// 🔧 Use the turn time from your logbook (Lesson 3)
let turnTime = 0.45

function turnLeft90 () {
    cuteBot.moveTime(cuteBot.Direction.left, 50, turnTime)
}

function turnRight90 () {
    cuteBot.moveTime(cuteBot.Direction.right, 50, turnTime)
}

function driveForward (seconds: number) {
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    cuteBot.moveTime(cuteBot.Direction.forward, 50, seconds)
    cuteBot.closeheadlights()
}

function victoryDance () {
    for (let index = 0; index < 2; index++) {
        cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0xff00ff)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0x00ffff)
        cuteBot.motors(60, -60)
        basic.pause(400)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0x00ffff)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0xff00ff)
        cuteBot.motors(-60, 60)
        basic.pause(400)
    }
    cuteBot.stopcar()
    cuteBot.closeheadlights()
    basic.showIcon(IconNames.Happy)
}

input.onButtonPressed(Button.A, function () {
    driveForward(1.5)
    turnLeft90()
    driveForward(1)
    turnRight90()
    driveForward(0.5)
})

input.onButtonPressed(Button.B, function () {
    victoryDance()
})

basic.showIcon(IconNames.Happy)
