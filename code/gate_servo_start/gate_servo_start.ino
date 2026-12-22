#include <Servo.h>

const int SERVO_PIN = 9;
const int CLOSED = 0;

Servo gate;

void setup() {
  gate.attach(SERVO_PIN);
  gate.write(CLOSED);
}

void loop() {
}
