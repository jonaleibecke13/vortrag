// wenn knopf"A" länger geklickt wird dann wird die helligkeit runtergestellt
input.onButtonEvent(Button.A, input.buttonEventValue(ButtonEvent.LongClick), function () {
    led.setBrightness(39)
})
// wenn der bildschirm nach rechts gedreht wird wird das bild mit gedreht,was darstellt wie der bildschirm sich dreht wenn man das tablet nach rechts dreht
input.onGesture(Gesture.TiltRight, function () {
    basic.showLeds(`
        . . . . #
        . . . . #
        . . . # #
        . . . . #
        . . . . #
        `)
})
// normalzustand jedes handys und tablets
input.onGesture(Gesture.LogoUp, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . # . .
        # # # # #
        `)
})
// wenn knopf "B" länger gedrückt wird,dann wird die helligkeit hochgestelt
input.onButtonEvent(Button.B, input.buttonEventValue(ButtonEvent.LongClick), function () {
    led.setBrightness(255)
})
// wenn der knopf "A" gedrückt wird dann wird das bild angezeigt,was darstellen soll das der bildschirm angemacht wurde
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . # . .
        # # # # #
        `)
})
// genauso wie wenn man den bildschirm nach rechts dreht,wird der bildschirm wenn man ihn nach links dreht mitgedreht
input.onGesture(Gesture.TiltLeft, function () {
    basic.showLeds(`
        # . . . .
        # . . . .
        # # . . .
        # . . . .
        # . . . .
        `)
})
// wenn knopf "B" gedrückt wird dann wird das bild auf der leuchtfläche gelöscht,was darstellen soll das der bildschirm deaktiviert wurde.
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.clearScreen()
})
// wenn geschüttelt wird,dann wird das bild wieder angezeigt,was darstellen soll das der bildschirm durch eine bewegung aktiviert wurde
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . # . .
        # # # # #
        `)
})
// wenn der bildschirm um 180 grad gedreht wird also sogesehen auf dem kopf steht,dreht dieser sich so das er wieder von uns aus normal steht
input.onGesture(Gesture.LogoDown, function () {
    basic.showLeds(`
        # # # # #
        . . # . .
        . . . . .
        . . . . .
        . . . . .
        `)
})
