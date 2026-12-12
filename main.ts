// 🤖 Cutebot Buddies starter program
// A: drive forward for 1 second
// B: spin in a circle
// A+B: stop and turn off the lights
// This checks that your robot, batteries, and extension all work.

input.onButtonPressed(Button.A, function () {
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    cuteBot.moveTime(cuteBot.Direction.forward, 50, 1)
    cuteBot.closeheadlights()
})

input.onButtonPressed(Button.B, function () {
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x0000ff)
    cuteBot.motors(40, -40)
    basic.pause(1500)
    cuteBot.stopcar()
    cuteBot.closeheadlights()
})

input.onButtonPressed(Button.AB, function () {
    cuteBot.stopcar()
    cuteBot.closeheadlights()
    basic.showIcon(IconNames.Asleep)
})

basic.showIcon(IconNames.Happy)
