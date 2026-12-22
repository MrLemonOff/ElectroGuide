const int RED = 10;
const int YELLOW = 9;
const int GREEN = 8;
const int BUTTON = 2;

bool wantToCross = false;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
}

void lights(bool r, bool y, bool g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

void waitTime(unsigned long ms, bool buttonCanStop) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    if (digitalRead(BUTTON) == LOW) wantToCross = true;
    if (buttonCanStop && wantToCross && millis() - start > 1000) return;
    delay(10);
  }
}

void loop() {
  lights(LOW, LOW, HIGH);
  waitTime(5000, true);

  lights(LOW, HIGH, LOW);
  waitTime(2000, false);

  lights(HIGH, LOW, LOW);
  wantToCross = false;
  waitTime(5000, false);
  wantToCross = false;
}
