const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int FRONT_TRIG = A0;
const int FRONT_ECHO = A1;
const int LEFT_TRIG = A2;
const int LEFT_ECHO = A3;
const int RIGHT_TRIG = A4;
const int RIGHT_ECHO = A5;

const int SPEED = 120;
const int TURN_SPEED = 140;
const int TURN_TIME = 430;
const int CELL_TIME = 1100;
const int OPEN_CM = 25;
const int FRONT_CM = 8;
const int NEAR_CM = 22;
const int WALL_CM = 12;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(FRONT_TRIG, OUTPUT);
  pinMode(FRONT_ECHO, INPUT);
  pinMode(LEFT_TRIG, OUTPUT);
  pinMode(LEFT_ECHO, INPUT);
  pinMode(RIGHT_TRIG, OUTPUT);
  pinMode(RIGHT_ECHO, INPUT);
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

int distance(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(3);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long time = pulseIn(echo, HIGH, 12000);
  if (time == 0) return 400;
  return time / 58;
}

void stopRobot() {
  drive(0, 0);
  delay(250);
}

void turnLeft() {
  drive(-TURN_SPEED, TURN_SPEED);
  delay(TURN_TIME);
  stopRobot();
}

void turnRight() {
  drive(TURN_SPEED, -TURN_SPEED);
  delay(TURN_TIME);
  stopRobot();
}

int offMiddle() {
  int left = distance(LEFT_TRIG, LEFT_ECHO);
  int right = distance(RIGHT_TRIG, RIGHT_ECHO);

  if (left < OPEN_CM && right < OPEN_CM) return left - right;
  if (left < OPEN_CM) return (left - WALL_CM) * 2;
  if (right < OPEN_CM) return (WALL_CM - right) * 2;
  return 0;
}

void driveOneCell() {
  unsigned long start = millis();

  while (true) {
    int front = distance(FRONT_TRIG, FRONT_ECHO);
    if (front < FRONT_CM) break;

    bool timeIsOver = millis() - start > CELL_TIME;
    if (timeIsOver && front > NEAR_CM) break;

    int fix = constrain(offMiddle() * 8, -50, 50);
    drive(SPEED - fix, SPEED + fix);
    delay(10);
  }

  stopRobot();
}

void loop() {
  int left = distance(LEFT_TRIG, LEFT_ECHO);
  delay(20);
  int front = distance(FRONT_TRIG, FRONT_ECHO);
  delay(20);
  int right = distance(RIGHT_TRIG, RIGHT_ECHO);

  if (left > OPEN_CM) {
    turnLeft();
  } else if (front <= OPEN_CM) {
    turnRight();
    if (right <= OPEN_CM) turnRight();
  }

  driveOneCell();
}
