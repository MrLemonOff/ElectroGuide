#include <DHT.h>

const int DHT_PIN = 2;

DHT dht(DHT_PIN, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float t = dht.readTemperature();
  float h = dht.readHumidity();

  if (isnan(t) || isnan(h)) {
    Serial.println("Sensor not found. Check the wires.");
    return;
  }

  Serial.print("Temperature ");
  Serial.print(t, 1);
  Serial.print("  Humidity ");
  Serial.println(h, 0);
}
