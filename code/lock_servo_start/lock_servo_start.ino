#include <Servo.h>

const int SERVO_PIN = 6;
const int OPEN = 90;

Servo lock;

void setup() {
  lock.attach(SERVO_PIN);
  lock.write(OPEN);
}

void loop() {
}
