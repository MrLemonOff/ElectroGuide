const int SOIL = A0;
const int RELAY = 7;

const int DRY = 580;
const int WET = 280;

const int THIRSTY = 35;
const unsigned long WATER_TIME = 3000;
const unsigned long REST_TIME = 20000;

const int RELAY_ON = LOW;
const int RELAY_OFF = HIGH;

void setup() {
  digitalWrite(RELAY, RELAY_OFF);
  pinMode(RELAY, OUTPUT);
  digitalWrite(RELAY, RELAY_OFF);
  Serial.begin(9600);
}

int readPercent() {
  long sum = 0;
  for (int i = 0; i < 10; i++) {
    sum = sum + analogRead(SOIL);
    delay(20);
  }
  int value = sum / 10;
  int percent = map(value, DRY, WET, 0, 100);
  return constrain(percent, 0, 100);
}

void loop() {
  int percent = readPercent();
  Serial.print("Soil: ");
  Serial.print(percent);
  Serial.println(" %");

  if (percent < THIRSTY) {
    Serial.println("Thirsty! Pump on.");
    digitalWrite(RELAY, RELAY_ON);
    delay(WATER_TIME);
    digitalWrite(RELAY, RELAY_OFF);
    Serial.println("Pump off. Waiting for the water to go down.");
    delay(REST_TIME);
  }

  delay(2000);
}
