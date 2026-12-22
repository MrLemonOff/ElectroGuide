#include <Servo.h>

const int ARM_PIN = 9;
const int SLIDE_PIN = 10;

Servo arm;
Servo slide;

void setup() {
  arm.attach(ARM_PIN);
  arm.write(90);
  delay(500);
  slide.attach(SLIDE_PIN);
  slide.write(90);
}

void loop() {
}
