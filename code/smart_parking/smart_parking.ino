#include <Servo.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int PLACE1 = A0;
const int PLACE2 = A1;
const int PLACE3 = A2;
const int GATE_SENSOR = 2;
const int SERVO_PIN = 9;

const int CLOSED = 0;
const int OPEN = 85;

Servo gate;
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  pinMode(PLACE1, INPUT);
  pinMode(PLACE2, INPUT);
  pinMode(PLACE3, INPUT);
  pinMode(GATE_SENSOR, INPUT);
  gate.attach(SERVO_PIN);
  gate.write(CLOSED);
  lcd.init();
  lcd.backlight();
}

bool car(int pin) {
  return digitalRead(pin) == LOW;
}

int freePlaces() {
  int n = 0;
  if (!car(PLACE1)) n++;
  if (!car(PLACE2)) n++;
  if (!car(PLACE3)) n++;
  return n;
}

void show(int n, const char* text) {
  lcd.setCursor(0, 0);
  lcd.print("Free places: ");
  lcd.print(n);
  lcd.print("  ");
  lcd.setCursor(0, 1);
  lcd.print(text);
}

void loop() {
  int n = freePlaces();

  if (n == 0) {
    show(n, "FULL            ");
  } else {
    show(n, "Welcome!        ");
  }

  if (n > 0 && car(GATE_SENSOR)) {
    show(n, "Gate is open    ");
    gate.write(OPEN);
    delay(4000);
    while (car(GATE_SENSOR)) delay(100);
    gate.write(CLOSED);
    delay(1000);
  }

  delay(200);
}
