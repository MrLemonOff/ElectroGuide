#include <Servo.h>

const int COUNT = 4;
const int SERVO_PINS[COUNT] = {3, 5, 6, 9};
const int MIDDLE = 90;

Servo joints[COUNT];

void setup() {
  for (int i = 0; i < COUNT; i++) {
    joints[i].attach(SERVO_PINS[i]);
    joints[i].write(MIDDLE);
  }
}

void loop() {
}
