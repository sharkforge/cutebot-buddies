// Lesson 3: Shapes and Loops
// Press A to drive a square. Press B to drive a triangle.
// 🔧 TUNE: change turnTime until your corners are 90 degrees!
//    Write your number in your robot logbook.

let turnTime = 0.45   // seconds to turn about 90 degrees at speed 50
let sideTime = 1      // seconds for each side of the shape

input.onButtonPressed(Button.A, function () {
    // A square has 4 sides and 4 turns, so repeat 4 times
    for (let index = 0; index < 4; index++) {
        cuteBot.moveTime(cuteBot.Direction.forward, 50, sideTime)
        cuteBot.moveTime(cuteBot.Direction.right, 50, turnTime)
    }
    basic.showIcon(IconNames.Square)
})

input.onButtonPressed(Button.B, function () {
    // A triangle turns 120 degrees at each corner (more than 90!)
    for (let index = 0; index < 3; index++) {
        cuteBot.moveTime(cuteBot.Direction.forward, 50, sideTime)
        cuteBot.moveTime(cuteBot.Direction.right, 50, turnTime * 1.33)
    }
    basic.showIcon(IconNames.Triangle)
})

basic.showIcon(IconNames.Happy)
