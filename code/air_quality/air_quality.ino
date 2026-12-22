#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int GAS = A0;
const int GREEN = 8;
const int YELLOW = 9;
const int RED = 10;
const int BUZZER = 6;

const int GOOD = 130;
const int BAD = 180;
const int WARM_UP_SECONDS = 120;

LiquidCrystal_I2C lcd(0x27, 16, 2);
int cleanAir = 1;

void setup() {
  pinMode(GREEN, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(RED, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  lcd.init();
  lcd.backlight();
  lcd.print("Warming up...");

  for (int s = WARM_UP_SECONDS; s > 0; s--) {
    lcd.setCursor(0, 1);
    lcd.print(s);
    lcd.print(" seconds   ");
    delay(1000);
  }

  cleanAir = max(1, readGas());
  lcd.clear();
}

int readGas() {
  long sum = 0;
  for (int i = 0; i < 20; i++) {
    sum = sum + analogRead(GAS);
    delay(10);
  }
  return sum / 20;
}

void show(bool g, bool y, bool r, const char* text) {
  digitalWrite(GREEN, g);
  digitalWrite(YELLOW, y);
  digitalWrite(RED, r);
  lcd.setCursor(0, 1);
  lcd.print(text);
}

void loop() {
  int percent = (long) readGas() * 100 / cleanAir;

  lcd.setCursor(0, 0);
  lcd.print("Air: ");
  lcd.print(percent);
  lcd.print(" %      ");

  if (percent < GOOD) {
    show(HIGH, LOW, LOW, "Good            ");
  } else if (percent < BAD) {
    show(LOW, HIGH, LOW, "Not so good     ");
  } else {
    show(LOW, LOW, HIGH, "Open a window!  ");
    digitalWrite(BUZZER, HIGH);
    delay(150);
    digitalWrite(BUZZER, LOW);
  }

  delay(800);
}
