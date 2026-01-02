enum RadioMessage {
    message1 = 49434,
    warm = 37195
}
input.onGesture(Gesture.Shake, function () {
    input.calibrateCompass()
})
input.onSound(DetectedSound.Loud, function () {
    TobbieII.dance(1)
})
basic.forever(function () {
	
})
