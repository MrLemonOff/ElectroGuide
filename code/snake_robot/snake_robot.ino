#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const int COUNT = 8;
const float BEND = 28;
const float SPEED = 2.4;
const float LAG = 0.8;
const float TURN = 0;

Adafruit_PWMServoDriver board = Adafruit_PWMServoDriver();

void setup() {
  board.begin();
  board.setOscillatorFrequency(27000000);
  board.setPWMFreq(50);
  delay(10);

  for (int i = 0; i < COUNT; i++) {
    setServo(i, 90);
  }
  delay(3000);
}

void setServo(int channel, float angle) {
  int pulse = 500 + angle / 180.0 * 1900;
  board.writeMicroseconds(channel, pulse);
}

void loop() {
  float t = millis() / 1000.0;
  float start = min(t - 3.0, 2.0) / 2.0;

  for (int i = 0; i < COUNT; i++) {
    float wave = BEND * sin(t * SPEED + i * LAG);
    setServo(i, 90 + (wave + TURN) * start);
  }
  delay(15);
}
