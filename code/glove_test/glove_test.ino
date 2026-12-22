#include <Wire.h>

const int MPU = 0x68;

const bool SWAP = false;
const int FORWARD = 1;
const int SIDE = 1;

void setup() {
  Serial.begin(9600);
  startSensor();
}

void startSensor() {
  Wire.begin();
  Wire.beginTransmission(MPU);
  Wire.write(0x6B);
  Wire.write(0);
  Wire.endTransmission();
}

int readTilt(int place) {
  Wire.beginTransmission(MPU);
  Wire.write(place);
  Wire.endTransmission(false);
  Wire.requestFrom(MPU, 2);
  int high = Wire.read();
  int low = Wire.read();
  int value = (high << 8) | low;
  return value / 164;
}

void loop() {
  int a = readTilt(0x3B);
  int b = readTilt(0x3D);
  int forward = (SWAP ? b : a) * FORWARD;
  int side = (SWAP ? a : b) * SIDE;

  Serial.print("forward ");
  Serial.print(forward);
  Serial.print("  side ");
  Serial.println(side);
  delay(300);
}
