// Lesson 4: Speed and Variables
// A: faster   B: slower   A+B: drive at the current speed
// Shake: show off curves and spins!

let speed = 30

input.onButtonPressed(Button.A, function () {
    speed = speed + 10
    if (speed > 100) {
        speed = 100
    }
    basic.showNumber(speed)
})

input.onButtonPressed(Button.B, function () {
    speed = speed - 10
    if (speed < 0) {
        speed = 0
    }
    basic.showNumber(speed)
})

input.onButtonPressed(Button.AB, function () {
    // Both wheels the same speed = straight line
    cuteBot.motors(speed, speed)
    basic.pause(1000)
    cuteBot.stopcar()
})

input.onGesture(Gesture.Shake, function () {
    // Left wheel faster than right = curve to the RIGHT
    cuteBot.motors(50, 20)
    basic.pause(1500)
    // Right wheel faster than left = curve to the LEFT
    cuteBot.motors(20, 50)
    basic.pause(1500)
    // One wheel forward, one backward = spin in place!
    cuteBot.motors(50, -50)
    basic.pause(1000)
    cuteBot.stopcar()
})

basic.showNumber(speed)
