const int GAS = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(analogRead(GAS));
  delay(1000);
}
