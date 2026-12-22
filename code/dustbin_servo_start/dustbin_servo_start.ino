#include <Servo.h>

const int SERVO_PIN = 6;
const int CLOSED = 90;

Servo lid;

void setup() {
  lid.attach(SERVO_PIN);
  lid.write(CLOSED);
}

void loop() {
}
