#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

const int SS_PIN = 10;
const int RST_PIN = 9;
const int SERVO_PIN = 6;
const int GREEN = 4;
const int RED = 3;
const int BUZZER = 2;

const int LOCKED = 0;
const int OPEN = 90;

byte myCard[4] = {0x3A, 0x7F, 0x12, 0xC4};

MFRC522 reader(SS_PIN, RST_PIN);
Servo lock;

void setup() {
  pinMode(GREEN, OUTPUT);
  pinMode(RED, OUTPUT);
  pinMode(BUZZER, OUTPUT);
  lock.attach(SERVO_PIN);
  lock.write(LOCKED);
  SPI.begin();
  reader.PCD_Init();
}

bool isMyCard() {
  for (byte i = 0; i < 4; i++) {
    if (reader.uid.uidByte[i] != myCard[i]) return false;
  }
  return true;
}

void beep(int times) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER, HIGH);
    delay(150);
    digitalWrite(BUZZER, LOW);
    delay(150);
  }
}

void openDoor() {
  digitalWrite(GREEN, HIGH);
  beep(1);
  lock.write(OPEN);
  delay(4000);
  lock.write(LOCKED);
  digitalWrite(GREEN, LOW);
}

void wrongCard() {
  digitalWrite(RED, HIGH);
  beep(2);
  delay(1000);
  digitalWrite(RED, LOW);
}

void loop() {
  if (!reader.PICC_IsNewCardPresent()) return;
  if (!reader.PICC_ReadCardSerial()) return;

  if (isMyCard()) {
    openDoor();
  } else {
    wrongCard();
  }

  reader.PICC_HaltA();
  reader.PCD_StopCrypto1();
}
