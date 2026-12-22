const int TRIG = 11;
const int ECHO = 12;
const int EYE_LEFT = A0;
const int EYE_RIGHT = A1;
const int BUTTON = A2;

const int WHITE = LOW;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(EYE_LEFT, INPUT);
  pinMode(EYE_RIGHT, INPUT);
  pinMode(BUTTON, INPUT_PULLUP);
}

int distance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long time = pulseIn(ECHO, HIGH, 6000);
  if (time == 0) return 400;
  return time / 58;
}

void loop() {
  Serial.print("distance ");
  Serial.print(distance());
  Serial.print("  left ");
  Serial.print(digitalRead(EYE_LEFT) == WHITE);
  Serial.print("  right ");
  Serial.print(digitalRead(EYE_RIGHT) == WHITE);
  Serial.print("  button ");
  Serial.println(digitalRead(BUTTON) == LOW);
  delay(300);
}
