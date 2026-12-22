#include <Servo.h>

const int S0 = 4;
const int S1 = 5;
const int S2 = 6;
const int S3 = 7;
const int OUT = 8;
const int ARM_PIN = 9;

Servo arm;

void setup() {
  Serial.begin(9600);
  pinMode(S0, OUTPUT);
  pinMode(S1, OUTPUT);
  pinMode(S2, OUTPUT);
  pinMode(S3, OUTPUT);
  pinMode(OUT, INPUT);
  digitalWrite(S0, HIGH);
  digitalWrite(S1, LOW);
  arm.attach(ARM_PIN);
  arm.write(90);
}

int readColour(int s2, int s3) {
  digitalWrite(S2, s2);
  digitalWrite(S3, s3);
  delay(20);
  long sum = 0;
  for (int i = 0; i < 5; i++) {
    sum = sum + pulseIn(OUT, LOW, 50000);
  }
  return sum / 5;
}

void loop() {
  Serial.print("red ");
  Serial.print(readColour(LOW, LOW));
  Serial.print("  green ");
  Serial.print(readColour(HIGH, HIGH));
  Serial.print("  blue ");
  Serial.println(readColour(LOW, HIGH));
  delay(800);
}
