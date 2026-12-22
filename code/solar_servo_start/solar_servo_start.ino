#include <Servo.h>

const int SERVO_PIN = 9;
const int MIDDLE = 90;

Servo panel;

void setup() {
  panel.attach(SERVO_PIN);
  panel.write(MIDDLE);
}

void loop() {
}
