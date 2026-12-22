#include <Servo.h>

const int TRIG = 9;
const int ECHO = 8;
const int SERVO_PIN = 6;

const int CLOSED = 90;
const int OPEN = 10;
const int NEAR_CM = 20;

Servo lid;
bool isOpen = false;
unsigned long lastSeen = 0;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  moveLid(CLOSED);
}

void moveLid(int angle) {
  lid.attach(SERVO_PIN);
  lid.write(angle);
  delay(600);
  lid.detach();
}

long distance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 25000);
  return time / 58;
}

void loop() {
  long cm = distance();
  bool hand = cm > 0 && cm < NEAR_CM;

  Serial.print(cm);
  Serial.print(" cm");

  if (hand) {
    lastSeen = millis();
    if (!isOpen) {
      Serial.print("  open");
      moveLid(OPEN);
      isOpen = true;
    }
  }

  if (isOpen && millis() - lastSeen > 3000) {
    Serial.print("  close");
    moveLid(CLOSED);
    isOpen = false;
  }

  Serial.println();
  delay(150);
}
