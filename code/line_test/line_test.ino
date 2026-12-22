const int EYE_LEFT = A0;
const int EYE_MIDDLE = A1;
const int EYE_RIGHT = A2;
const int BLACK = HIGH;

void setup() {
  Serial.begin(9600);
  pinMode(EYE_LEFT, INPUT);
  pinMode(EYE_MIDDLE, INPUT);
  pinMode(EYE_RIGHT, INPUT);
}

void loop() {
  Serial.print("left ");
  Serial.print(digitalRead(EYE_LEFT) == BLACK);
  Serial.print("  middle ");
  Serial.print(digitalRead(EYE_MIDDLE) == BLACK);
  Serial.print("  right ");
  Serial.println(digitalRead(EYE_RIGHT) == BLACK);
  delay(300);
}
