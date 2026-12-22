#include <Servo.h>

const int COUNT = 4;
const int KNOB_PINS[COUNT] = {A0, A1, A2, A3};
const int SERVO_PINS[COUNT] = {3, 5, 6, 9};
const int MIN_ANGLE[COUNT] = {10, 10, 30, 60};
const int MAX_ANGLE[COUNT] = {170, 140, 160, 125};
const float SMOOTH = 0.08;

Servo joints[COUNT];
float angles[COUNT] = {90, 90, 90, 90};

void setup() {
  for (int i = 0; i < COUNT; i++) {
    joints[i].write(90);
    joints[i].attach(SERVO_PINS[i]);
  }
  delay(500);
}

void loop() {
  for (int i = 0; i < COUNT; i++) {
    int knob = analogRead(KNOB_PINS[i]);
    int target = map(knob, 0, 1023, MIN_ANGLE[i], MAX_ANGLE[i]);
    angles[i] = angles[i] + (target - angles[i]) * SMOOTH;
    joints[i].write(round(angles[i]));
  }
  delay(15);
}
