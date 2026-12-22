#include <SPI.h>
#include <Wire.h>
#include <RF24.h>

const int MPU = 0x68;

const bool SWAP = false;
const int FORWARD = 1;
const int SIDE = 1;

const int CE_PIN = 9;
const int CSN_PIN = 10;
const byte ADDRESS[6] = "glove";
const int REST = 20;
const int FULL = 60;

struct Message {
  int left;
  int right;
};

RF24 radio(CE_PIN, CSN_PIN);
Message message;

void setup() {
  startSensor();
  radio.begin();
  radio.setChannel(90);
  radio.setPALevel(RF24_PA_LOW);
  radio.openWritingPipe(ADDRESS);
  radio.stopListening();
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

int power(int tilt, int strongest) {
  int size = min(abs(tilt), FULL);
  if (size < REST) return 0;
  int result = map(size, REST, FULL, 90, strongest);
  return tilt > 0 ? result : -result;
}

void loop() {
  int a = readTilt(0x3B);
  int b = readTilt(0x3D);
  int forward = (SWAP ? b : a) * FORWARD;
  int side = (SWAP ? a : b) * SIDE;

  int speed = power(forward, 220);
  int turn = power(side, 150);

  message.left = constrain(speed + turn, -255, 255);
  message.right = constrain(speed - turn, -255, 255);
  radio.write(&message, sizeof(message));
  delay(50);
}
