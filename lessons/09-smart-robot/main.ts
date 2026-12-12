// Lesson 9: Smart Robot (modes / state machine)
// The robot follows a line. If an obstacle blocks the line,
// it drives AROUND it and finds the line again.
//
// Modes (states):
//   0 = STOPPED   (waiting, all off)
//   1 = FOLLOW    (following the line)
//   2 = DODGE     (driving around an obstacle)
//   3 = SEARCH    (looking for the line after dodging)
//
// A: start   B: stop

let STOPPED = 0
let FOLLOW = 1
let DODGE = 2
let SEARCH = 3

let mode = 0
let distance = 0
let lastTurn = 0
let fast = 40       // 🔧
let slow = 5        // 🔧
let tooClose = 12   // 🔧 cm
let turnTime = 0.45 // 🔧 your 90-degree turn time from the logbook

function setMode (newMode: number) {
    mode = newMode
    basic.showNumber(mode)
    if (mode == STOPPED) {
        cuteBot.stopcar()
        cuteBot.closeheadlights()
    } else if (mode == FOLLOW) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    } else if (mode == DODGE) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
    } else if (mode == SEARCH) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x0000ff)
    }
}

function followLine () {
    if (cuteBot.tracking(cuteBot.TrackingState.L_R_line)) {
        cuteBot.motors(fast, fast)
    } else if (cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)) {
        cuteBot.motors(slow, fast)
        lastTurn = 0
    } else if (cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)) {
        cuteBot.motors(fast, slow)
        lastTurn = 1
    } else {
        if (lastTurn == 0) {
            cuteBot.motors(-20, 30)
        } else {
            cuteBot.motors(30, -20)
        }
    }
}

function dodgeObstacle () {
    // Drive a "box" around the obstacle on the right side:
    // turn right, forward, turn left, forward (past it), turn left
    cuteBot.stopcar()
    music.playTone(440, music.beat(BeatFraction.Eighth))
    cuteBot.moveTime(cuteBot.Direction.right, 50, turnTime)
    cuteBot.moveTime(cuteBot.Direction.forward, 40, 0.8)
    cuteBot.moveTime(cuteBot.Direction.left, 50, turnTime)
    cuteBot.moveTime(cuteBot.Direction.forward, 40, 1.2)
    cuteBot.moveTime(cuteBot.Direction.left, 50, turnTime)
    setMode(SEARCH)
}

function searchForLine () {
    // Creep forward until either sensor sees the line
    if (cuteBot.tracking(cuteBot.TrackingState.L_R_unline)) {
        cuteBot.motors(25, 25)
    } else {
        // Found it! Turn back onto the line (to the right) and follow
        cuteBot.moveTime(cuteBot.Direction.right, 40, turnTime * 0.8)
        lastTurn = 1
        setMode(FOLLOW)
    }
}

input.onButtonPressed(Button.A, function () {
    setMode(FOLLOW)
})

input.onButtonPressed(Button.B, function () {
    setMode(STOPPED)
})

basic.forever(function () {
    if (mode == FOLLOW) {
        // Safety first: check for obstacles BEFORE following the line
        distance = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)
        if (distance > 0 && distance < tooClose) {
            setMode(DODGE)
        } else {
            followLine()
        }
    } else if (mode == DODGE) {
        dodgeObstacle()
    } else if (mode == SEARCH) {
        searchForLine()
    }
})

setMode(STOPPED)
