const int PLACE1 = A0;
const int PLACE2 = A1;
const int PLACE3 = A2;
const int GATE_SENSOR = 2;

void setup() {
  Serial.begin(9600);
  pinMode(PLACE1, INPUT);
  pinMode(PLACE2, INPUT);
  pinMode(PLACE3, INPUT);
  pinMode(GATE_SENSOR, INPUT);
}

int car(int pin) {
  return digitalRead(pin) == LOW ? 1 : 0;
}

void loop() {
  Serial.print("place 1: ");
  Serial.print(car(PLACE1));
  Serial.print("  place 2: ");
  Serial.print(car(PLACE2));
  Serial.print("  place 3: ");
  Serial.print(car(PLACE3));
  Serial.print("  gate: ");
  Serial.println(car(GATE_SENSOR));
  delay(500);
}
