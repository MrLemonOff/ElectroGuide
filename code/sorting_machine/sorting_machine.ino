#include <Servo.h>

const int S0 = 4;
const int S1 = 5;
const int S2 = 6;
const int S3 = 7;
const int OUT = 8;
const int ARM_PIN = 9;
const int SLIDE_PIN = 10;

const int PICK = 160;
const int READ = 90;
const int DROP = 20;

const int RED_CUP = 18;
const int GREEN_CUP = 66;
const int YELLOW_CUP = 114;
const int OTHER_CUP = 162;

const int LIMIT = 45;
const int SAMPLES[4][3] = {
  {48, 121, 98},
  {95, 70, 88},
  {38, 50, 92},
  {150, 160, 130}
};
const int CUPS[3] = {RED_CUP, GREEN_CUP, YELLOW_CUP};

Servo arm;
Servo slide;

void setup() {
  Serial.begin(9600);
  pinMode(S0, OUTPUT);
  pinMode(S1, OUTPUT);
  pinMode(S2, OUTPUT);
  pinMode(S3, OUTPUT);
  pinMode(OUT, INPUT);
  digitalWrite(S0, HIGH);
  digitalWrite(S1, LOW);
  arm.attach(ARM_PIN);
  arm.write(READ);
  delay(500);
  slide.attach(SLIDE_PIN);
  slide.write(90);
  delay(500);
}

int readColour(int s2, int s3) {
  digitalWrite(S2, s2);
  digitalWrite(S3, s3);
  delay(20);
  long sum = 0;
  for (int i = 0; i < 5; i++) {
    sum = sum + pulseIn(OUT, LOW, 50000);
  }
  return sum / 5;
}

int findColour() {
  int red = readColour(LOW, LOW);
  int green = readColour(HIGH, HIGH);
  int blue = readColour(LOW, HIGH);

  int best = -1;
  long bestDistance = 1000000;

  for (int i = 0; i < 4; i++) {
    long r = red - SAMPLES[i][0];
    long g = green - SAMPLES[i][1];
    long b = blue - SAMPLES[i][2];
    long d = r * r + g * g + b * b;
    if (d < bestDistance) {
      bestDistance = d;
      best = i;
    }
  }

  if (bestDistance > (long)LIMIT * LIMIT) return -1;
  return best;
}

void loop() {
  arm.write(PICK);
  delay(700);
  arm.write(READ);
  delay(700);

  int colour = findColour();
  Serial.println(colour);
  if (colour == 3) {
    delay(1000);
    return;
  }

  if (colour >= 0) slide.write(CUPS[colour]);
  else slide.write(OTHER_CUP);
  delay(600);

  arm.write(DROP);
  delay(900);
}
