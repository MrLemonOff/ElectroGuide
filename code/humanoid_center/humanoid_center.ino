#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver board = Adafruit_PWMServoDriver();

void setup() {
  board.begin();
  board.setOscillatorFrequency(27000000);
  board.setPWMFreq(50);
  delay(10);

  for (int i = 0; i < 16; i++) {
    setServo(i, 90);
  }
}

void setServo(int channel, float angle) {
  int pulse = 500 + angle / 180.0 * 1900;
  board.writeMicroseconds(channel, pulse);
}

void loop() {
}
