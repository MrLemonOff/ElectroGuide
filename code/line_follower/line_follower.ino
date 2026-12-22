const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int EYE_LEFT = A0;
const int EYE_MIDDLE = A1;
const int EYE_RIGHT = A2;

const int BLACK = HIGH;
const int SPEED = 110;
const int SLOW = 0;

int lastSide = 0;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(EYE_LEFT, INPUT);
  pinMode(EYE_MIDDLE, INPUT);
  pinMode(EYE_RIGHT, INPUT);
  delay(3000);
}

void drive(int left, int right) {
  digitalWrite(IN1, left > 0);
  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0);
  digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left));
  analogWrite(ENB, abs(right));
}

void loop() {
  bool left = digitalRead(EYE_LEFT) == BLACK;
  bool middle = digitalRead(EYE_MIDDLE) == BLACK;
  bool right = digitalRead(EYE_RIGHT) == BLACK;

  if (left && !right) {
    lastSide = -1;
    drive(SLOW, SPEED);
  } else if (right && !left) {
    lastSide = 1;
    drive(SPEED, SLOW);
  } else if (middle || (left && right)) {
    drive(SPEED, SPEED);
  } else if (lastSide < 0) {
    drive(-SPEED, SPEED);
  } else if (lastSide > 0) {
    drive(SPEED, -SPEED);
  } else {
    drive(0, 0);
  }

  delay(5);
}
