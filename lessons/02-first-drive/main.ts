// Lesson 2: First Drive
// Remember: add the "cutebot" extension first!
// Press A to run the driving routine. Press B for an emergency stop.

input.onButtonPressed(Button.A, function () {
    // Forward: green lights
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    cuteBot.moveTime(cuteBot.Direction.forward, 50, 1)

    // Backward: red lights
    cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
    cuteBot.moveTime(cuteBot.Direction.backward, 50, 1)

    // Turn left: only the left light, in yellow
    // (Heads up: in code RGB_R is the light the dropdown calls "Left_RGB")
    cuteBot.closeheadlights()
    cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0xffff00)
    cuteBot.moveTime(cuteBot.Direction.left, 50, 0.5)

    // Turn right: only the right light, in yellow
    cuteBot.closeheadlights()
    cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0xffff00)
    cuteBot.moveTime(cuteBot.Direction.right, 50, 0.5)

    // All done!
    cuteBot.closeheadlights()
    basic.showIcon(IconNames.Yes)
})

input.onButtonPressed(Button.B, function () {
    cuteBot.stopcar()
    cuteBot.closeheadlights()
})

basic.showIcon(IconNames.Happy)
