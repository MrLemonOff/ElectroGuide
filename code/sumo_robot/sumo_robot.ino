const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int TRIG = 11;
const int ECHO = 12;
const int EYE_LEFT = A0;
const int EYE_RIGHT = A1;
const int BUTTON = A2;

const int WHITE = LOW;
const int FULL = 255;
const int SEARCH = 130;
const int SEE_CM = 60;

int side = 1;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(EYE_LEFT, INPUT);
  pinMode(EYE_RIGHT, INPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  drive(0, 0);

  while (digitalRead(BUTTON) == HIGH) {
  }
  delay(5000);
}

void drive(int left, int right) {
  digitalWrite(IN1, left > 0);
  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0);
  digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left));
  analogWrite(ENB, abs(right));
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
  bool left = digitalRead(EYE_LEFT) == WHITE;
  bool right = digitalRead(EYE_RIGHT) == WHITE;

  if (left || right) {
    side = left ? 1 : -1;
    drive(-200, -200);
    delay(350);
    drive(180 * side, -180 * side);
    delay(300);
    return;
  }

  if (distance() < SEE_CM) {
    drive(FULL, FULL);
  } else {
    drive(SEARCH * side, -SEARCH * side);
  }
  delay(10);
}
