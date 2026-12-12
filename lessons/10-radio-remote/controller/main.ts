// Lesson 10: Radio Remote (CONTROLLER micro:bit, the one in your hand)
// Tilt to steer! Hold A to drive forward, B to drive backward.
// ⚠️ Change the radio group to your TEAM'S number (1-255). It must match the robot!

let throttle = 0
let steer = 0

radio.setGroup(7)
basic.showString("C")

basic.forever(function () {
    // How much is the controller tilted left/right? (-1023 to 1023)
    steer = Math.map(input.acceleration(Dimension.X), -1023, 1023, -40, 40)

    if (input.buttonIsPressed(Button.A)) {
        throttle = 50
    } else if (input.buttonIsPressed(Button.B)) {
        throttle = -50
    } else {
        throttle = 0
    }

    // Send both numbers to the robot as a name + value pair
    radio.sendValue("t", throttle)
    radio.sendValue("s", steer)
    basic.pause(50)
})

input.onGesture(Gesture.Shake, function () {
    // Honk!
    radio.sendString("honk")
})
