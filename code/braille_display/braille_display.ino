#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const int NEXT = 2;
const int BACK = 3;
const int DOTS = 6;
const int DOWN = 90;
const int LIFT = 36;

const byte LETTERS[26] = {
  1, 3, 9, 25, 17, 11, 27, 19, 10, 26, 5, 7, 13,
  29, 21, 15, 31, 23, 14, 30, 37, 39, 58, 45, 61, 53
};

Adafruit_PWMServoDriver board = Adafruit_PWMServoDriver();
String text = "hello";
int place = 0;

void setup() {
  Serial.begin(9600);
  pinMode(NEXT, INPUT_PULLUP);
  pinMode(BACK, INPUT_PULLUP);
  board.begin();
  board.setOscillatorFrequency(27000000);
  board.setPWMFreq(50);
  delay(10);
  Serial.println("Type a word and press Enter");
  showLetter();
}

void setServo(int channel, float angle) {
  int pulse = 500 + angle / 180.0 * 1900;
  board.writeMicroseconds(channel, pulse);
}

void showLetter() {
  char letter = text[place];
  byte dots = 0;
  if (letter >= 'a' && letter <= 'z') {
    dots = LETTERS[letter - 'a'];
  }

  for (int i = 0; i < DOTS; i++) {
    int angle = DOWN;
    if (bitRead(dots, i)) {
      if (i < 3) angle = DOWN + LIFT;
      else angle = DOWN - LIFT;
    }
    setServo(i, angle);
    delay(40);
  }

  Serial.print("Letter: ");
  Serial.println(letter);
}

void loop() {
  if (Serial.available()) {
    String typed = Serial.readStringUntil('\n');
    typed.trim();
    typed.toLowerCase();
    if (typed.length() > 0) {
      text = typed;
      place = 0;
      Serial.print("Word: ");
      Serial.println(text);
      showLetter();
    }
  }

  if (digitalRead(NEXT) == LOW) {
    if (place < (int)text.length() - 1) place++;
    showLetter();
    delay(300);
  }

  if (digitalRead(BACK) == LOW) {
    if (place > 0) place--;
    showLetter();
    delay(300);
  }
}
