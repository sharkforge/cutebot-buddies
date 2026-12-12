// 🏁 Cutebot Buddies: Obstacle Course Runner
// Everything from Lessons 1-9 in one program.
//
// What it does:
//   • Follows the black line (with gentle steering)
//   • Drives straight across short GAPS in the line
//   • Drives AROUND obstacles sitting on the line, then finds the line again
//   • After dodging every obstacle on the course, the next wall it sees
//     is the GARAGE: it parks and does a victory dance!
//
// Buttons:   A = go   B = stop   A+B = show how many obstacles it has dodged
// Headlights: 🟢 follow  🟡 crossing a gap  🔵 searching  🔴 dodging  🟣 finished
//
// 🔧 Every robot and every course is different. Tune the numbers in
//    the SETTINGS section and write your best values in your logbook!

// ===================== SETTINGS =====================
let fast = 40               // outside wheel speed while following
let slow = 8                // inside wheel speed while steering
let tooClose = 12           // cm: closer than this = obstacle (or the garage wall)
let turnTime = 0.45         // seconds for a 90-degree turn at speed 50
let gapTime = 400           // ms to drive straight when the line disappears (gaps)
let dodgeSide = 0.8         // seconds to drive sideways away from the obstacle
let dodgePast = 1.2         // seconds to drive past the obstacle
let obstaclesOnCourse = 1   // how many obstacles sit on the line before the garage
// ====================================================

// Modes
let STOPPED = 0
let FOLLOW = 1
let DODGE = 2
let SEARCH = 3
let FINISHED = 4

let mode = 0
let distance = 0
let lastTurn = 0
let lostSince = 0
let dodged = 0
let startTime = 0

function setMode (newMode: number) {
    mode = newMode
    if (mode == STOPPED) {
        cuteBot.stopcar()
        cuteBot.closeheadlights()
        basic.showIcon(IconNames.Asleep)
    } else if (mode == FOLLOW) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
        basic.showArrow(ArrowNames.North)
    } else if (mode == DODGE) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
        basic.showIcon(IconNames.Surprised)
    } else if (mode == SEARCH) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x0000ff)
        basic.showIcon(IconNames.Confused)
    } else if (mode == FINISHED) {
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff00ff)
    }
}

// ----- Skill: line following (Lesson 8) + gap crossing -----
function followLine () {
    if (cuteBot.tracking(cuteBot.TrackingState.L_R_line)) {
        lostSince = 0
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
        cuteBot.motors(fast, fast)
    } else if (cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)) {
        lostSince = 0
        cuteBot.motors(slow, fast)
        lastTurn = 0
    } else if (cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)) {
        lostSince = 0
        cuteBot.motors(fast, slow)
        lastTurn = 1
    } else {
        // Both sensors lost the line
        if (lostSince == 0) {
            lostSince = input.runningTime()
        }
        if (input.runningTime() - lostSince < gapTime) {
            // Maybe it's a GAP: keep going straight for a moment
            cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xffff00)
            cuteBot.motors(30, 30)
        } else {
            // Still lost: spin the way we last turned to find the line
            cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x0000ff)
            if (lastTurn == 0) {
                cuteBot.motors(-20, 30)
            } else {
                cuteBot.motors(30, -20)
            }
        }
    }
}

// ----- Skill: drive around an obstacle (Lesson 9) -----
function dodgeObstacle () {
    cuteBot.stopcar()
    music.playTone(440, music.beat(BeatFraction.Eighth))
    cuteBot.moveTime(cuteBot.Direction.right, 50, turnTime)
    cuteBot.moveTime(cuteBot.Direction.forward, 40, dodgeSide)
    cuteBot.moveTime(cuteBot.Direction.left, 50, turnTime)
    cuteBot.moveTime(cuteBot.Direction.forward, 40, dodgePast)
    cuteBot.moveTime(cuteBot.Direction.left, 50, turnTime)
    dodged = dodged + 1
    setMode(SEARCH)
}

// ----- Skill: find the line again after dodging -----
function searchForLine () {
    if (cuteBot.tracking(cuteBot.TrackingState.L_R_unline)) {
        cuteBot.motors(25, 25)
    } else {
        cuteBot.moveTime(cuteBot.Direction.right, 40, turnTime * 0.8)
        lastTurn = 1
        lostSince = 0
        setMode(FOLLOW)
    }
}

// ----- Skill: park in the garage and celebrate (Lesson 5) -----
function finish () {
    setMode(FINISHED)
    cuteBot.stopcar()
    basic.showNumber(Math.round((input.runningTime() - startTime) / 1000))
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
    music.playTone(523, music.beat(BeatFraction.Quarter))
    music.playTone(659, music.beat(BeatFraction.Quarter))
    music.playTone(784, music.beat(BeatFraction.Half))
    basic.showIcon(IconNames.Happy)
}

input.onButtonPressed(Button.A, function () {
    dodged = 0
    lostSince = 0
    startTime = input.runningTime()
    setMode(FOLLOW)
})

input.onButtonPressed(Button.B, function () {
    setMode(STOPPED)
})

input.onButtonPressed(Button.AB, function () {
    basic.showNumber(dodged)
})

// ----- The brain: decide what to do based on the mode -----
basic.forever(function () {
    if (mode == FOLLOW) {
        distance = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)
        if (distance > 0 && distance < tooClose) {
            if (dodged < obstaclesOnCourse) {
                setMode(DODGE)
            } else {
                finish()
            }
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
