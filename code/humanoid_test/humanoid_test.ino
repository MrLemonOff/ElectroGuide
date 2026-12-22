#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const int LEFT_HIP = 0;
const int RIGHT_HIP = 1;
const int LEFT_FOOT = 2;
const int RIGHT_FOOT = 3;
const int LEFT_ARM = 4;
const int RIGHT_ARM = 5;
const int NECK = 6;
const int COUNT = 7;

const int TRIM[COUNT] = {0, 0, 0, 0, 0, 0, 0};

const int BUZZER = 6;
const int TRIG = 7;
const int ECHO = 8;

Adafruit_PWMServoDriver board = Adafruit_PWMServoDriver();

void setup() {
  Serial.begin(9600);
  pinMode(BUZZER, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  board.begin();
  board.setOscillatorFrequency(27000000);
  board.setPWMFreq(50);
  delay(10);
  stand();
  delay(2000);
}

void move(int joint, float angle) {
  float real = 90 + angle + TRIM[joint];
  int pulse = 500 + real / 180.0 * 1900;
  board.writeMicroseconds(joint, pulse);
}

void stand() {
  for (int i = 0; i < COUNT; i++) {
    move(i, 0);
  }
}

void beep(int times) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER, HIGH);
    delay(80);
    digitalWrite(BUZZER, LOW);
    delay(80);
  }
}

int distance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 12000);
  if (time == 0) return 400;
  return time / 58;
}

void loop() {
  for (int i = 0; i < COUNT; i++) {
    int size = 20;
    if (i == LEFT_FOOT || i == RIGHT_FOOT) size = 10;

    move(i, size);
    delay(350);
    move(i, -size);
    delay(700);
    move(i, 0);
    delay(350);
  }

  beep(2);
  Serial.print("distance ");
  Serial.println(distance());
  delay(2000);
}
