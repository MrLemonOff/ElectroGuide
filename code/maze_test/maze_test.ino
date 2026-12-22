const int FRONT_TRIG = A0;
const int FRONT_ECHO = A1;
const int LEFT_TRIG = A2;
const int LEFT_ECHO = A3;
const int RIGHT_TRIG = A4;
const int RIGHT_ECHO = A5;

void setup() {
  Serial.begin(9600);
  pinMode(FRONT_TRIG, OUTPUT);
  pinMode(FRONT_ECHO, INPUT);
  pinMode(LEFT_TRIG, OUTPUT);
  pinMode(LEFT_ECHO, INPUT);
  pinMode(RIGHT_TRIG, OUTPUT);
  pinMode(RIGHT_ECHO, INPUT);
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

void loop() {
  int left = distance(LEFT_TRIG, LEFT_ECHO);
  delay(30);
  int front = distance(FRONT_TRIG, FRONT_ECHO);
  delay(30);
  int right = distance(RIGHT_TRIG, RIGHT_ECHO);

  Serial.print("left ");
  Serial.print(left);
  Serial.print("  front ");
  Serial.print(front);
  Serial.print("  right ");
  Serial.println(right);
  delay(400);
}
