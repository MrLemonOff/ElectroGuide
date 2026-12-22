#include <SoftwareSerial.h>

const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int FROM_PHONE = A0;
const int TO_PHONE = A1;

const int SPEED = 170;
const int TURN = 140;
const unsigned long SAFE_TIME = 3000;

SoftwareSerial phone(FROM_PHONE, TO_PHONE);
unsigned long lastLetter = 0;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  phone.begin(9600);
  drive(0, 0);
}

void drive(int left, int right) {
  digitalWrite(IN1, left > 0);
  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0);
  digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left));
  analogWrite(ENB, abs(right));
}

void loop() {
  if (phone.available()) {
    char letter = phone.read();

    if (letter == 'F') drive(SPEED, SPEED);
    else if (letter == 'B') drive(-SPEED, -SPEED);
    else if (letter == 'L') drive(-TURN, TURN);
    else if (letter == 'R') drive(TURN, -TURN);
    else if (letter == 'S') drive(0, 0);
    else return;

    lastLetter = millis();
  }

  if (millis() - lastLetter > SAFE_TIME) {
    drive(0, 0);
  }
}
