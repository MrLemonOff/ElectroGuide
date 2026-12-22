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

const float HIP = 20;
const float LEAN = 20;
const float ARM_DOWN = 70;
const float STEP_SPEED = 0.05;
const int HELLO_CM = 20;

Adafruit_PWMServoDriver board = Adafruit_PWMServoDriver();

void setup() {
  pinMode(BUZZER, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  board.begin();
  board.setOscillatorFrequency(27000000);
  board.setPWMFreq(50);
  delay(10);
  stand();
  beep(1);
  delay(3000);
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
  move(LEFT_ARM, ARM_DOWN);
  move(RIGHT_ARM, -ARM_DOWN);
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

void walk(int steps, int direction) {
  for (float phase = 0; phase < steps * PI; phase = phase + STEP_SPEED) {
    float hip = HIP * cos(phase) * direction;
    float lean = -LEAN * sin(phase);

    move(LEFT_HIP, hip);
    move(RIGHT_HIP, hip);
    move(LEFT_FOOT, lean);
    move(RIGHT_FOOT, lean);
    move(LEFT_ARM, ARM_DOWN + 15 * cos(phase));
    move(RIGHT_ARM, -ARM_DOWN + 15 * cos(phase));
    delay(18);
  }
}

void hello() {
  stand();
  delay(300);
  beep(2);

  for (int i = 0; i < 4; i++) {
    move(RIGHT_ARM, 75);
    move(NECK, 12);
    delay(300);
    move(RIGHT_ARM, 45);
    move(NECK, -12);
    delay(300);
  }

  stand();
  delay(500);
}

void loop() {
  if (distance() < HELLO_CM) {
    hello();
    walk(4, -1);
  } else {
    walk(2, 1);
  }
}
