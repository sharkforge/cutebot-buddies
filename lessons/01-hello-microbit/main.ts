// Lesson 1: Hello, micro:bit!
// No robot needed. Try this in the simulator first!

// "on start" runs ONE time when the micro:bit turns on
basic.showIcon(IconNames.Happy)

// Button A: show a heart
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
})

// Button B: scroll your name (change it to YOUR name!)
input.onButtonPressed(Button.B, function () {
    basic.showString("CUTEBOT")
})

// A and B together: play a little tune (micro:bit V2 has a speaker)
input.onButtonPressed(Button.AB, function () {
    music.playTone(262, music.beat(BeatFraction.Half))
    music.playTone(330, music.beat(BeatFraction.Half))
    music.playTone(392, music.beat(BeatFraction.Half))
    music.playTone(523, music.beat(BeatFraction.Whole))
})

// Shake: roll a dice from 1 to 6
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 6))
})
