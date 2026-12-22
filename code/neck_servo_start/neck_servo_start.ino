#include <Servo.h>

const int SERVO_PIN = 9;
const int MIDDLE = 90;

Servo neck;

void setup() {
  neck.attach(SERVO_PIN);
  neck.write(MIDDLE);
}

void loop() {
}
