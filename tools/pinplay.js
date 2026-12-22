const G = 12, S = (w, h, pins) => ({w, h, pins:Object.fromEntries(pins.split(" ").map(p => { const [n, x, y] = p.split(":"); return [n, [+x, +y]]; }))});
const run = (names, x, y) => names.split(" ").map((n, i) => `${n}:${x + i * 13}:${y}`).join(" "), nan = (names, y) => names.split(" ").map((n, i) => `${n}:${28 + i * G}:${y}`).join(" ");
const PIN = {
  uno:S(330, 240, run("SCL SDA AREF GND.1 13 12 11 10 9 8", 38, 18) + " " + run("7 6 5 4 3 2 1 0", 176, 18) + " " + run("IOREF RESET 3V3 5V GND.2 GND.3 VIN", 82, 222) + " " + run("A0 A1 A2 A3 A4 A5", 181, 222)),
  nano:S(222, 92, nan("1 0 RESET.1 GND.1 2 3 4 5 6 7 8 9 10 11 12", 8) + " " + nan("VIN GND.2 RESET.2 5V A7 A6 A5 A4 A3 A2 A1 A0 AREF 3V3 13", 80)),
  esp32cam:S(126, 194, "5V:6:92 GND.1:6:105 12:6:118 13:6:131 15:6:144 14:6:157 2:6:170 4:6:183 3V3.1:120:92 16:120:105 0:120:118 GND.2:120:131 3V3.2:120:144 3:120:157 1:120:170 GND.3:120:183"),
  led:S(40, 66, "C:14:62 A:26:62"), resistor:S(84, 38, "1:6:12 2:78:12"), button:S(58, 58, "1.l:5:11 1.r:53:11 2.l:5:47 2.r:53:47"), buzzer:S(64, 68, "1:26:66 2:38:66"), pot:S(76, 80, "GND:14:76 SIG:38:76 VCC:62:76"),
  ldr:S(64, 92, "VCC:20:90 GND:32:90 AO:44:90"), servo:S(112, 96, "GND:18:94 V+:30:94 SIG:42:94"), lcd1602:S(264, 116, "GND:6:36 VCC:6:48 SDA:6:60 SCL:6:72"), ultrasonic:S(108, 80, "VCC:36:78 TRIG:48:78 ECHO:60:78 GND:72:78"),
  dht11:S(64, 92, "VCC:20:90 DATA:32:90 GND:44:90"), relay:S(116, 82, "VCC:14:80 GND:26:80 IN:38:80 COM:74:80 NO:86:80 NC:98:80"), soil:S(64, 106, "VCC:20:58 GND:32:58 AO:44:58"), gas:S(64, 92, "VCC:20:90 GND:32:90 AO:44:90"),
  irobstacle:S(66, 76, "VCC:21:74 OUT:33:74 GND:45:74"), dcmotor:S(90, 74, "1:4:21 2:4:45"), hc05:S(88, 84, "STATE:14:82 RXD:26:82 TXD:38:82 GND:50:82 VCC:62:82 EN:74:82"), battery:S(104, 56, "VCC:102:16 GND:102:40"), psu:S(160, 104, "VCC:122:100 GND:142:100"),
  pump:S(128, 150, "VCC:30:146 GND:46:146"), joystick:S(90, 94, "GND:21:92 VCC:33:92 VRx:45:92 VRy:57:92 SW:69:92"), hc08:S(88, 44, "1A:8:40 1B:20:40 1Y:32:40 2A:44:40 2B:56:40 2Y:68:40 GND:80:40 3Y:80:4 3A:68:4 3B:56:4 4Y:44:4 4A:32:4 4B:20:4 VCC:8:4"),
  breadboard:{w:420, h:248, pins:{}}, bb_mini:{w:264, h:168, pins:{}}
};
const ROWY = {breadboard:[58, 70, 82, 94, 106, 142, 154, 166, 178, 190], bb_mini:[18, 30, 42, 54, 66, 102, 114, 126, 138, 150]}, RAILY = {tp:18, tn:30, bp:218, bn:230};
for (const t of ["breadboard", "bb_mini"]) { const P = PIN[t].pins, n = t == "bb_mini" ? 17 : 30; for (let c = 1; c <= n; c++) [..."abcdefghij"].forEach((r, i) => P[r + c] = [18 + G * c, ROWY[t][i]]); if (n == 30) for (let i = 1; i <= 25; i++) for (const r in RAILY) P[r + "." + i] = [42 + G * i, RAILY[r]]; }
const MAP = {
  uno:["uno", {GND:"GND.2", GND2:"GND.3", GND3:"GND.1", RST:"RESET"}], nano:["nano", {RST:"RESET.2", RST2:"RESET.1", GND:"GND.2", GND2:"GND.1", REF:"AREF"}], esp:["esp32cam", {GND:"GND.1"}], bb:["breadboard", {}], bbmini:["bb_mini", {}],
  led:["led", {"+":"A", "-":"C"}], res:["resistor", {a:"1", b:"2"}], btn:["button", {}], buzz:["buzzer", {"+":"1", "-":"2"}], pot:["pot", {}], lcd:["lcd1602", {}], mq:["gas", {}], tt:["dcmotor", {"+":"1", "-":"2"}], hc05:["hc05", {}], sg90:["servo", {G:"GND", V:"V+", S:"SIG"}], sr04:["ultrasonic", {}],
  relay:["relay", {}], soil:["soil", {AOUT:"AO"}], pump:["pump", {"+":"VCC", "-":"GND"}], box4:["battery", {"+":"VCC", "-":"GND"}], ir:["irobstacle", {}], line:["irobstacle", {}], dht:["dht11", {"-":"GND", "+":"VCC", S:"DATA"}], ldrm:["ldr", {"-":"GND", "+":"VCC", S:"AO"}], solar:["psu", {"+":"VCC", "-":"GND"}]
};
const COL = {red:"#e0524b", black:"#1d2126", blue:"#4d9bff", green:"#2fbc57", orange:"#f0a13c", yellow:"#f5d33c", purple:"#c678dd", white:"#e8e8e8", cyan:"#3ccfcf"};
const LIBS = {
  servos:(pins, math) => ({name:"Adafruit_PWMServoDriver", desc:"Stand-in for the PCA9685 board: the servos are on the Arduino pins", code:`#include <Servo.h>

const int SERVO_COUNT = ${pins.length};
const int SERVO_PINS[SERVO_COUNT] = {${pins.join(", ")}};
Servo boardServos[SERVO_COUNT];

class Adafruit_PWMServoDriver {
 public:
  void begin() {
    for (int i = 0; i < SERVO_COUNT; i++) {
      boardServos[i].attach(SERVO_PINS[i]);
      boardServos[i].write(90);
    }
  }
  void setOscillatorFrequency(long speed) {
  }
  void setPWMFreq(int speed) {
  }
  void writeMicroseconds(int channel, int pulse) {
    int angle = round((pulse - 500) * 180.0 / 1900.0);
    boardServos[channel].write(constrain(angle, 0, 180));
  }
};
${math ? `
float sin(float x) {
  while (x > 3.14159265) x = x - 6.2831853;
  while (x < -3.14159265) x = x + 6.2831853;
  float s = x * x;
  return x * (1 - s / 6 * (1 - s / 20 * (1 - s / 42 * (1 - s / 72 * (1 - s / 110)))));
}

float cos(float x) {
  return sin(x + 1.5707963);
}
` : ""}`}),
  card:{name:"MFRC522", desc:"Stand-in for the RC522 card reader: two buttons are the cards", code:`struct CardId {
  byte size;
  byte uidByte[10];
};

class MFRC522 {
 public:
  CardId uid;
  int goodButton;
  int wrongButton;

  MFRC522(int ss, int rst) {
    goodButton = ss;
    wrongButton = rst;
  }
  void PCD_Init() {
    pinMode(goodButton, INPUT_PULLUP);
    pinMode(wrongButton, INPUT_PULLUP);
  }
  void fill(byte a, byte b, byte c, byte d) {
    uid.size = 4;
    uid.uidByte[0] = a;
    uid.uidByte[1] = b;
    uid.uidByte[2] = c;
    uid.uidByte[3] = d;
  }
  bool PICC_IsNewCardPresent() {
    if (digitalRead(goodButton) == LOW) {
      fill(0x3A, 0x7F, 0x12, 0xC4);
      return true;
    }
    if (digitalRead(wrongButton) == LOW) {
      fill(0x11, 0x22, 0x33, 0x44);
      return true;
    }
    return false;
  }
  bool PICC_ReadCardSerial() {
    return true;
  }
  void PICC_HaltA() {
  }
  void PCD_StopCrypto1() {
  }
};
`},
  radio:{name:"RF24", desc:"Stand-in for the nRF24L01 radio: one wire between the two boards", code:`#include <SoftwareSerial.h>

SoftwareSerial radioWire(9, 10);
const int RF24_PA_LOW = 0;

class RF24 {
 public:
  RF24(int ce, int csn) {
  }
  bool begin() {
    radioWire.begin(9600);
    return true;
  }
  void setChannel(int number) {
  }
  void setPALevel(int level) {
  }
  void openWritingPipe(const byte* address) {
  }
  void openReadingPipe(int number, const byte* address) {
  }
  void stopListening() {
  }
  void startListening() {
  }
  bool available() {
    return radioWire.available() > 0;
  }
  bool write(Message* m, int size) {
    radioWire.print(m->left);
    radioWire.print(",");
    radioWire.println(m->right);
    return true;
  }
  void read(Message* m, int size) {
    m->left = radioWire.parseInt();
    m->right = radioWire.parseInt();
    radioWire.readStringUntil(10);
  }
};
`}
};
const DRV = "PinPlay has no L298N motor driver yet. In this file a small 74HC08 chip does its job, so you see the direction of the motors, not the speed. In real life that chip is too weak for motors, so buy the L298N.", LINE = "PinPlay has no line sensor yet. In this file obstacle sensors take its place.", PCA = "PinPlay has no PCA9685 servo board yet. In this file the servos go straight to the Arduino pins.";
const SPEC = {
  "traffic-light-system":{at:{btn:0}, play:"Press the green button with the mouse, like a person who wants to cross."},
  "air-quality-monitor":{bot:["mq", "lcd"], code:[["WARM_UP_SECONDS = 120", "WARM_UP_SECONDS = 5"]], play:"Wait 5 seconds. Then open the menu of the gas sensor (right click) and move **Gas level** up.", note:["The warm up time is 5 seconds in this file, not 120. A real sensor needs the 120 seconds."]},
  "weather-station":{flip:1, code:[["isnan(t) || isnan(h)", "t != t || h != h"]], top:["dht", "lcd"], play:"Open the menu of the DHT11 (right click) and change the temperature and the humidity."},
  "smart-dustbin":{flip:1, top:["sv", "eye"], play:"Open the menu of the distance sensor (right click) and set **Distance** to 10 cm. The lid servo turns."},
  "smart-irrigation-system":{flip:1, top:["relay", "soil"], right:["box", "pump"], code:[["DRY = 580", "DRY = 0"], ["WET = 280", "WET = 1023"], ["RELAY_ON = LOW", "RELAY_ON = HIGH"], ["RELAY_OFF = HIGH", "RELAY_OFF = LOW"]], play:"Open the menu of the soil sensor (right click) and set **Moisture** to 100. The pump starts for 3 seconds.", note:["The soil sensor and the relay of PinPlay work the other way round, so 4 numbers in the code are different."]},
  "smart-parking-system":{flip:1, top:["s1", "s2", "s3", "sv", "gate", "lcd"], play:"Click a sensor to park a car in front of it. The last sensor is the gate."},
  "solar-tracking-system":{flip:1, drop:["panel", "ra", "rb"], cut:["bb.h25"], top:["sv", "ll", "lr", "sun"], extra:[["sun", "pot"]], wires:[["uno.A2", "sun.SIG", "purple"], ["bb.T+20", "sun.VCC", "red"], ["bb.T-21", "sun.GND", "black"]], code:[["left - right", "right - left"]], play:"Open the menu of one light sensor (right click) and move **Light level**. The servo turns to the brighter side.", note:["PinPlay has no solar panel yet. In this file a knob takes the place of the panel and its two resistors.", "The light sensors of PinPlay count the other way round, so one line in the code is different."]},
  "robotic-arm":{top:["sb", "ss", "se", "sg"], right:["box"], play:"Open the menu of a knob (right click) and move **Position**. The servo of this knob follows."},
  "line-follower-robot":{car:1, bot:["sl", "sm", "sr"], play:"Click a sensor. Light on means white floor, light off means black line.", note:[DRV, LINE]},
  "obstacle-avoiding-robot":{car:1, bot:["sv", "eye"], play:"Open the menu of the distance sensor (right click) and set **Distance** to 10 cm. The robot stops, looks and turns.", note:[DRV]},
  "sumo-robot":{car:1, bot:["sn", "sl", "sr"], play:"Press the button and wait 5 seconds. Then change the distance, or click a floor sensor (light on means the white edge).", note:[DRV, LINE]},
  "maze-solver-robot":{car:1, state:{sl:{value:8}, sf:{value:60}, sr:{value:8}}, bot:["sl", "sf", "sr"], play:"The three distance sensors are left, front and right. Open the menu of the middle one (right click) and set **Distance** to 5 cm. The robot finds a new way.", note:[DRV]},
  "bluetooth-controlled-car":{car:1, drop:["hc"], cut:["bb.g7", "bb.g6", "bb.g5"], move:{r1:["bb.f4", "bb.f10"]}, extra:[["hc2", "hc05"]], wires:[["bb.b2", "hc2.VCC", "red"], ["bb.b4", "hc2.GND", "black"], ["uno.A0", "hc2.TXD", "green"], ["bb.h4", "hc2.RXD", "yellow"]], play:"Open the **Bluetooth** tab, connect the phone to HC-05 and send F, B, L, R or S.", note:[DRV]},
  "surveillance-robot":{car:1, noENA:1, code:[["const go = letter", "const tellRobot = letter"], ["go(\"S\"); };", "tellRobot(\"S\"); };"], ["    go(button.dataset.go);", "    tellRobot(button.dataset.go);"], ["() => go(button.dataset.go)", "() => tellRobot(button.dataset.go)"]], play:"Open the **Browser** tab and go to **192.168.4.1**. You see a test picture and the drive buttons. In the menu of the ESP32-CAM (right click) you can choose your own webcam.", note:[DRV]},
  "snake-robot":{servos:[2, 3, 4, 5, 6, 7, 8, 9], keys:["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7"], play:"Press Start and wait 3 seconds. The wave runs through the 8 servos.", note:[PCA]},
  "electronic-braille-display":{code:[["bitRead(dots, i)", "(dots >> i) & 1"], ["Type a word and press Enter", "Type a word. Then press Enter."]], servos:[4, 5, 6, 7, 8, 9], keys:["s0", "s1", "s2", "s3", "s4", "s5"], play:"Type a word in the Serial box and press Send. The two buttons go to the next and the last letter.", note:[PCA]},
  "humanoid-robot":{servos:[2, 3, 4, 5, 9, 10, 11], keys:["hl", "hr", "al", "ar", "sl", "sr", "nk"], drop:["bz"], cut:["bb.a16", "bb.g16"], extra:[["bz2", "buzzer"]], extraAt:[210, 250], wires:[["bb.h7", "bz2.1", "purple"], ["bb.h12", "bz2.2", "black"]], bot:["eye"], play:"Open the menu of the distance sensor (right click) and set **Distance** to 10 cm. The robot says hello.", note:[PCA]},
  "gesture-controlled-robot":{car:1, two:"car", pos:{gb:[60, 330]}, drop:["cn", "gn", "mpu", "nine"], lib:LIBS.radio, extra:[["joy", "joystick"]], extraAt:[540, 400], wires:[["joy.VRy", "gb.a4", "green"], ["joy.VRx", "gb.a5", "blue"], ["gb.a12", "joy.VCC", "red"], ["gb.a14", "joy.GND", "black"], ["gb.i3", "uno.9", "orange"], ["gb.b14", "uno.GND3", "black"]], code:[[/void startSensor\(\) {[\s\S]*?\n}\n/, "void startSensor() {\n}\n"], [/int readTilt\(int place\) {[\s\S]*?\n}\n/, "int readTilt(int place) {\n  int value = analogRead(place == 0x3B ? A0 : A1);\n  return (value - 512) / 5;\n}\n"]], play:"The joystick is your hand. Move it (right click, **X axis** and **Y axis**) and the motors turn.", note:[DRV, "PinPlay has no MPU6050 sensor and no nRF24L01 radio yet. In this file a joystick is your hand, and one wire between the two boards is the radio."]},
  "rfid-door-lock":{drop:["rc"], top2:["sv"], extra:[["good", "button"], ["bad", "button"]], lib:LIBS.card, wires:[["uno.10", "good.1.l", "purple"], ["uno.9", "bad.1.l", "white"], ["good.2.l", "bb.T-3", "black"], ["bad.2.l", "bb.T-5", "black"]], play:"The left button is your card, the right button is a wrong card. Hold it for one moment.", note:["PinPlay has no RC522 card reader yet. In this file two buttons are the two cards."]},
  "automatic-sorting-machine":{flip:1, drop:["tcs"], top:["s1", "s2", "knob"], extra:[["knob", "pot"]], wires:[["uno.A0", "knob.SIG", "yellow"], ["bb.T+15", "knob.VCC", "red"], ["bb.T-16", "knob.GND", "black"]], code:[[/int readColour[\s\S]*?\n}\n\nint findColour\(\) {[\s\S]*?\n}\n/, "int findColour() {\n  return analogRead(A0) / 256;\n}\n"]], play:"The knob is the candy: turn it from red to green, yellow and empty (right click, **Position**).", note:["PinPlay has no TCS3200 colour sensor yet. In this file a knob takes its place, so the colour part of the code is shorter."]}
};
module.exports = (p, read) => {
  const spec = SPEC[p.id]; if (!spec) return null;
  const parts = [], wires = [], ids = {}, count = {}, used = new Set(), re = {}, moves = p.steps.flatMap(s => s.do), put = Object.fromEntries(Object.entries(p.put).map(([k, v]) => [k, spec.move?.[k] ? {...v, h:spec.move[k]} : v])), drop = new Set(spec.drop || []);
  if (spec.car) { drop.add("drv"); drop.add("box"); } if (spec.servos) { drop.add("pca"); drop.add("nine"); }
  const add = (k, t, x, y, rot = 0, props = {}, state) => { const id = t + (count[t] = (count[t] || 0) + 1), q = {id, type:t, x:Math.round(x), y:Math.round(y), rot, props}; if (state) q.state = state; ids[k] = q; parts.push(q); return q; };
  const abs = (q, n) => { const d = PIN[q.type], [px, py] = d.pins[n], cx = d.w / 2, cy = d.h / 2, a = q.rot * Math.PI / 180, dx = px - cx, dy = py - cy; return [q.x + cx + dx * Math.cos(a) - dy * Math.sin(a), q.y + cy + dx * Math.sin(a) + dy * Math.cos(a)]; };
  const seat = (k, t, rot, pin, hole, props, state) => { const q = add(k, t, 0, 0, rot, props, state), [hx, hy] = abs(ids[hole[0]], hole[1]), [x, y] = abs(q, pin); q.x = Math.round(hx - x); q.y = Math.round(hy - y); for (const n in PIN[t].pins) { const [ax, ay] = abs(q, n), b = ids[hole[0]]; for (const h in PIN[b.type].pins) { const [bx, by] = abs(b, h); if (Math.hypot(ax - bx, ay - by) < 2.5) used.add(hole[0] + "." + h); } } return q; };
  const flip = r => spec.flip ? "jihgfedcba"["abcdefghij".indexOf(r)] : r, mir = r => "jihgfedcba"["abcdefghij".indexOf(r)];
  const hole = s => { const [b, h] = s.split("."); let m = h.match(/^([TB])([+-])(\d+)$/); if (m) return [b, ((m[1] == "T") == !!spec.flip ? "t" : "b") + (m[2] == "+" ? "p" : "n") + "." + Math.min(25, Math.max(1, m[3] - 2))]; m = h.match(/^([a-j])(\d+)$/); return [b, flip(m[1]) + m[2]]; };
  const free = ([b, h]) => { const B = ids[b], all = PIN[B.type].pins; let c; if (h.includes(".")) { const [r, n] = h.split("."); c = Array.from({length:25}, (_, i) => i + 1).sort((x, y) => Math.abs(x - n) - Math.abs(y - n)).map(i => r + "." + i); } else { const m = h.match(/^([a-j])(\d+)$/); let r = m[1], n = m[2]; const top = r <= "e", g = re[b + (top ? "t" : "b") + n]; if (g) { if ((g[0] == "t") != top) r = mir(r); n = g.slice(1); } const half = r <= "e" ? "abcde" : "jihgf"; c = [r, ...half].map(x => x + n); } const got = c.find(x => all[x] && !used.has(b + "." + x)); if (!got) throw Error(p.id + ": no free hole for " + h); used.add(b + "." + got); return B.id + ":" + got; };
  const isBoard = k => /^bb/.test(put[k]?.m || "");
  const node = s => { const i = s.indexOf("."), k = s.slice(0, i), n = s.slice(i + 1); if (isBoard(k)) return free(hole(s)); const q = ids[k]; if (!q) throw Error(p.id + ": no part for " + s); const m = Object.values(MAP).find(([t, r]) => t == q.type && r[n]), name = PIN[q.type].pins[n] ? n : m && m[1][n]; if (!PIN[q.type].pins[name]) throw Error(p.id + ": no pin " + s); return q.id + ":" + name; };
  const wire = (a, b, c) => { let x = node(b), y; if (/^uno\.GND/.test(a) && /:[tb]n\./.test(x)) y = ids.uno.id + (/:tn\./.test(x) ? ":GND.1" : ":GND.2"); wires.push([y || node(a), x, COL[c] || COL.cyan]); };
  const main = Object.keys(put).filter(k => k != "espT" && ["uno", "esp"].includes(put[k].m)), nano = Object.keys(put).find(k => put[k].m == "nano"), boards = Object.keys(put).filter(isBoard);
  const bx = main.length ? (put[main[0]].m == "esp" ? 260 : 400) : 0; let by = 0;
  for (const k of main) add(k, MAP[put[k].m][0], 0, 0, 0, put[k].m == "esp" ? {camsrc:"test"} : {});
  for (const b of boards) add(b, MAP[put[b].m][0], ...(spec.pos?.[b] || [bx, by]));
  const side = r => r <= "e" ? "t" : "b";
  for (const k in put) { const v = put[k]; if (drop.has(k) || !v.h) continue; const h = [].concat(v.h).map(hole), [b, a] = h[0], r = a[0], c = +a.slice(1), row = side(r);
    if (v.m == "led") seat(k, "led", 180, "A", h[0], {color:v.o.c});
    else if (v.m == "btn") { seat(k, "button", 0, "1.l", [b, "e" + c], {}); re[b + "t" + (c + 2)] = "b" + (c + 4); re[b + "b" + c] = "t" + c; }
    else if (v.m == "buzz") { const u = v.h.length > 1 ? h[1] : [b, "e" + (c + 3)]; seat(k, "buzzer", 0, "1", h[0], {}); if (side(u[1][0]) != row || +u[1].slice(1) != c + 1) re[b + side(u[1][0]) + u[1].slice(1)] = row + (c + 1); }
    else if (v.m == "pot") { seat(k, "pot", 0, "GND", h[0], {}); re[b + row + (c + 1)] = row + (c + 2); re[b + row + (c + 2)] = row + (c + 4); }
    else if (v.m == "nano") seat(k, "nano", 180, "13", [b, "c1"], {}); }
  for (const k in put) { const v = put[k]; if (drop.has(k) || v.m != "res" || !v.h) continue; const [h1, h2] = v.h.map(hole), b = h1[0], val = v.o.v + "Ω", r = h1[1][0], c = +h1[1].slice(1);
    if (h2[1].includes(".")) { const c2 = +(re[b + side(r) + c] || "x" + c).slice(1), up = h2[1][0] == "t"; seat(k, "resistor", up ? 90 : 270, "2", [b, r + c2], {value:val}); wires.push([ids[k].id + ":1", free(h2), COL.black]); }
    else if (h1[1].slice(1) == h2[1].slice(1)) { seat(k, "resistor", 90, "1", [b, "i" + c], {value:val}); ids[k].tail = 1; }
    else { seat(k, "resistor", 0, "1", h1, {value:val}); re[b + side(r) + h2[1].slice(1)] = side(r) + (c + 6); } }
  const isTop = boards.length ? ids[boards[0]] : null, D = isTop ? PIN[isTop.type] : {w:0, h:240}, X = bx, sticks = parts.some(q => q.type == "resistor" && q.y < by - 5);
  const model = k => (spec.extra || []).find(e => e[0] == k)?.[1] || MAP[put[k].m]?.[0], P2 = {battery:{cells:4}, psu:{volts:5, amps:1}};
  const row = (list, x, top) => { for (const k of list) { const t = model(k), d = PIN[t]; add(k, t, x, top ? by - d.h - (sticks ? 70 : 46) : by + D.h + (sticks && spec.flip ? 70 : 46), !top && /servo|ultra|irob|ldr|dht|gas|psu/.test(t) ? 180 : 0, P2[t] || {}); x += d.w + 22; } return x; };
  if (spec.top) row(spec.top, X, 1); if (spec.top2) row(spec.top2, X, 0); if (spec.bot) row(spec.bot, X, 0);
  if (spec.right) { let y = by; for (const k of spec.right) { const t = model(k), d = PIN[t]; add(k, t, X + D.w + 50, y, t == "battery" ? 180 : 0, P2[t] || {}); y += d.h + 40; } }
  const own = {car() {
    const cx = X + D.w + 60, chip = add("chip", "hc08", cx, by + 40), five = main[0] == "uno" ? "bb.a2" : "esp.5V", gnd = main[0] == "uno" ? "uno.GND3" : "esp.GND";
    add("ml", "dcmotor", cx + 190, by - 40); add("mr", "dcmotor", cx + 190, by + 90);
    const go = {IN1:"1A", IN2:"2A", IN3:"3A", IN4:"4A"}, W = (a, b, c) => wires.push([a, b, COL[c]]);
    for (const m of moves) if (m[0] == "w" && /^drv\./.test(m[2]) && !/^(ml|mr|box)\./.test(m[1])) { const pin = m[2].slice(4), s = node(m[1]); if (go[pin]) W(s, chip.id + ":" + go[pin], m[3]); else if (pin == "ENA") { W(s, chip.id + ":1B", m[3]); W(chip.id + ":1B", chip.id + ":2B", m[3]); } else if (pin == "ENB") { W(s, chip.id + ":3B", m[3]); W(chip.id + ":3B", chip.id + ":4B", m[3]); } }
    if (spec.noENA) { for (const n of ["1B", "2B", "3B", "4B"]) W(chip.id + ":VCC", chip.id + ":" + n, "white"); W(ids.esp.id + ":5V", chip.id + ":VCC", "red"); W(ids.esp.id + ":GND.1", chip.id + ":GND", "black"); }
    else later.push(() => { wire(five, "chip.VCC", "red"); wire(gnd, "chip.GND", "black"); });
    W(chip.id + ":1Y", ids.ml.id + ":1", "red"); W(chip.id + ":2Y", ids.ml.id + ":2", "black"); W(chip.id + ":3Y", ids.mr.id + ":1", "red"); W(chip.id + ":4Y", ids.mr.id + ":2", "black");
  }}, later = [];
  if (spec.extra) { let [x, y] = spec.extraAt || [X + 40, by + D.h + 60]; for (const [k, t] of spec.extra) if (!ids[k]) { add(k, t, x, y, t == "hc05" ? 180 : 0, t == "hc05" ? {name:"HC-05", role:"slave", pin:"1234", baud:"9600"} : {}); x += 110; } }
  if (spec.top2) ids.sv && (ids.sv.x = X + 260);
  if (spec.car) own.car();
  if (spec.servos) { const n = spec.keys.length, uno = main[0], half = Math.ceil(n / 2), sx = uno ? 0 : 0; spec.keys.forEach((k, i) => { const top = i < half; add(k, "servo", (uno ? -10 : -110) + (top ? i : i - half) * 126, top ? by - 180 : by + (uno ? 240 : D.h) + (spec.bot ? 170 : 60), top ? 0 : 180); }); add("box", "battery", uno ? 690 : D.w + 130, by + 20, 180, {cells:4}); if (spec.bot) { ids.eye.x = 60; } }
  const skip = m => drop.has(m), cut = new Set(spec.cut || []);
  for (const m of moves) { if (m[0] != "w") continue; let [, a, b, c] = m; const ka = a.split(".")[0], kb = b.split(".")[0]; if (spec.car && a == "sv.V") b = "bb.a2"; else if (skip(ka) || skip(kb)) continue; if (/^espT/.test(ka + kb) || cut.has(a) || cut.has(b)) continue; wire(a, b, c); }
  for (const f of later) f(); for (const [a, b, c] of spec.wires || []) wire(a, b, c);
  if (spec.servos) { const board = ids[main[0] || nano], g = main[0] ? "GND.2" : null; spec.keys.forEach((k, i) => { const s = ids[k].id; wires.push([board.id + ":" + spec.servos[i], s + ":SIG", COL.orange]); const prev = i ? ids[spec.keys[i - 1]].id : null; wires.push([i ? prev + ":V+" : ids.box.id + ":VCC", s + ":V+", COL.red]); wires.push([i ? prev + ":GND" : ids.box.id + ":GND", s + ":GND", COL.black]); }); wires.push([ids.box.id + ":GND", board.id + ":" + (g || "GND.2"), COL.black]); }
  for (const k in ids) if (ids[k].tail) { delete ids[k].tail; wires.push([ids[k].id + ":2", free(["bb", "a4"]), COL.black]); }
  for (const k in spec.state || {}) ids[k].state = spec.state[k];
  let code = read(p.code.main.file); const two = spec.two && read(p.code[spec.two].file); for (const [a, b] of spec.code || []) { const n = code.replace(a, b); if (n == code) throw Error(p.id + ": code text not found " + a); code = n; }
  const plain = t => t.replace(/(\d+)\.(0[0-7]\d*)\b/g, (m, i, d) => `${+(i + d)} / 1${"0".repeat(d.length)}.0`); code = plain(code);
  const boardId = (two ? ids[nano] : ids[main[0]] || ids[nano]).id, lib = spec.lib || (spec.servos ? LIBS.servos(spec.servos, /\b(sin|cos)\(/.test(code)) : null);
  const kit = [], blank = {}, big = q => /uno|nano|esp32|breadboard|bb_mini/.test(q.type), flat = q => ({...q, rot:q.type == "led" ? 180 : 0}); let kx = 0, ky = 0, kh = 0;
  for (const q of [...parts.filter(big), ...parts.filter(q => !big(q)).sort((a, b) => PIN[b.type].h - PIN[a.type].h || (a.type < b.type ? -1 : a.type > b.type ? 1 : 0))]) { const d = PIN[q.type], first = !big(q) && kit.length && big(kit[kit.length - 1]); if (kx && (first || kx + d.w > 900)) { kx = 0; ky += kh + (first ? 90 : 60); kh = 0; } kit.push({...flat(q), x:kx, y:ky}); kx += d.w + 50; kh = Math.max(kh, d.h); }
  for (const b of [boardId, ...(two ? [ids[main[0]].id] : [])]) blank[b] = "void setup() {\n\n}\n\nvoid loop() {\n\n}\n";
  return {name:p.name, play:spec.play, note:spec.note || [], ids:Object.fromEntries(Object.entries(ids).map(([k, q]) => [k, q.id])), kit:{version:3, app:"wok", parts:kit, wires:[], sketches:blank, blocks:{}, editorModes:{[boardId]:"code"}, libraries:lib ? [lib] : []}, data:{version:3, app:"wok", parts, wires, sketches:{[boardId]:code + "\n", ...(two ? {[ids[main[0]].id]:plain(two) + "\n"} : {})}, blocks:{}, editorModes:{[boardId]:"code"}, libraries:lib ? [lib] : []}};
};
