#include <SPI.h>
#include <RF24.h>

const int ENA = 5;
const int IN1 = 2;
const int IN2 = 4;
const int IN3 = 7;
const int IN4 = 8;
const int ENB = 6;
const int CE_PIN = 9;
const int CSN_PIN = 10;
const byte ADDRESS[6] = "glove";
const unsigned long SAFE_TIME = 500;

struct Message {
  int left;
  int right;
};

RF24 radio(CE_PIN, CSN_PIN);
Message message;
unsigned long lastMessage = 0;

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENB, OUTPUT);
  drive(0, 0);

  radio.begin();
  radio.setChannel(90);
  radio.setPALevel(RF24_PA_LOW);
  radio.openReadingPipe(1, ADDRESS);
  radio.startListening();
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
  if (radio.available()) {
    radio.read(&message, sizeof(message));
    drive(message.left, message.right);
    lastMessage = millis();
  }

  if (millis() - lastMessage > SAFE_TIME) {
    drive(0, 0);
  }
}
