#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

const int DHT_PIN = 2;

DHT dht(DHT_PIN, DHT11);
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  dht.begin();
  lcd.init();
  lcd.backlight();
  lcd.print("Weather station");
  delay(2000);
  lcd.clear();
}

const char* feeling(float t, float h) {
  if (t < 17) return "Cold";
  if (t > 26) return "Hot ";
  if (h < 30) return "Dry ";
  if (h > 65) return "Wet ";
  return "Nice";
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();

  if (isnan(t) || isnan(h)) {
    lcd.setCursor(0, 0);
    lcd.print("Sensor not found");
    lcd.setCursor(0, 1);
    lcd.print("Check the wires ");
    delay(2000);
    return;
  }

  lcd.setCursor(0, 0);
  lcd.print("Temp   ");
  lcd.print(t, 1);
  lcd.print(" C    ");

  lcd.setCursor(0, 1);
  lcd.print("Hum    ");
  lcd.print(h, 0);
  lcd.print(" % ");
  lcd.print(feeling(t, h));
  lcd.print("  ");

  delay(2000);
}
