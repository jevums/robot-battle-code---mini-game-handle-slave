radio.onReceivedStringDeprecated(function (receivedString) {
    item = receivedString
    if (item.compare("A") == 0) {
        sumobit.runMotor(SumobitMotorChannel.Both, SumobitMotorDirection.Forward, 255)
    } else if (item.compare("B") == 0) {
        sumobit.runMotor(SumobitMotorChannel.Both, SumobitMotorDirection.Backward, 255)
    } else if (item.compare("C") == 0) {
        sumobit.setMotorsSpeed(-255, 255)
    } else if (item.compare("D") == 0) {
        sumobit.setMotorsSpeed(255, -255)
    } else if (item.compare("0") == 0) {
        sumobit.setMotorsSpeed(0, 0)
    }
})
let item = ""
radio.setGroup(1)
radio.setTransmitPower(7)
basic.showIcon(IconNames.Heart)
