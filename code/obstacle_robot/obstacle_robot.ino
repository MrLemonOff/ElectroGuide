#include <Servo.h>

const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int SERVO_PIN = 9;
const int TRIG = 11;
const int ECHO = 12;

const int SPEED = 140;
const int STOP_CM = 25;
const int MIDDLE = 90;
const int LEFT = 160;
const int RIGHT = 20;

Servo neck;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  neck.attach(SERVO_PIN);
  neck.write(MIDDLE);
  delay(3000);
}

void drive(int left, int right) {
  digitalWrite(IN1, left > 0);
  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0);
  digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left));
  analogWrite(ENB, abs(right));
}

int distance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 25000);
  if (time == 0) return 400;
  return time / 58;
}

int lookAt(int angle) {
  neck.write(angle);
  delay(500);
  return distance();
}

void loop() {
  if (distance() > STOP_CM) {
    drive(SPEED, SPEED);
    delay(40);
    return;
  }

  drive(0, 0);
  delay(300);
  drive(-SPEED, -SPEED);
  delay(300);
  drive(0, 0);

  int left = lookAt(LEFT);
  int right = lookAt(RIGHT);
  neck.write(MIDDLE);
  delay(400);

  if (left > right) {
    drive(-SPEED, SPEED);
  } else {
    drive(SPEED, -SPEED);
  }
  delay(450);
  drive(0, 0);
  delay(200);
}
