#include <Servo.h>

const int LIGHT_LEFT = A0;
const int LIGHT_RIGHT = A1;
const int PANEL = A2;
const int SERVO_PIN = 9;

const int LIMIT = 30;
const int MIN_ANGLE = 40;
const int MAX_ANGLE = 140;

Servo panel;
int angle = 90;
int counter = 0;

void setup() {
  Serial.begin(9600);
  panel.attach(SERVO_PIN);
  panel.write(angle);
  delay(1000);
}

int average(int pin) {
  long sum = 0;
  for (int i = 0; i < 8; i++) {
    sum = sum + analogRead(pin);
  }
  return sum / 8;
}

void loop() {
  int left = average(LIGHT_LEFT);
  int right = average(LIGHT_RIGHT);
  int difference = left - right;

  if (difference > LIMIT) angle++;
  if (difference < -LIMIT) angle--;
  angle = constrain(angle, MIN_ANGLE, MAX_ANGLE);
  panel.write(angle);

  counter++;
  if (counter >= 25) {
    counter = 0;
    float volts = average(PANEL) * 5.0 / 1023.0 * 2.0;
    Serial.print("left ");
    Serial.print(left);
    Serial.print("  right ");
    Serial.print(right);
    Serial.print("  panel ");
    Serial.print(volts, 1);
    Serial.println(" V");
  }

  delay(40);
}
