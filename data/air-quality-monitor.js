{
const L = [["g", "green", 4], ["y", "yellow", 10], ["r", "red", 16]];
PROJECT({
  id:"air-quality-monitor", name:"Air Quality Monitor", lv:2, ord:2, time:"1 hour 30 minutes",
  line:"It smells the air and shows green, yellow or red. Time to open a window?",
  lead:"A gas sensor feels bad air: smoke, alcohol, many people in a small room. The lights and the screen tell you if the air is good. If it is bad, it beeps.",
  safe:"This is for learning. It is **not** a safety alarm. For fire, gas or carbon monoxide, buy a real alarm from a shop. The metal head of the sensor gets hot, this is normal: do not touch it.",
  parts:[KIT.P.uno(), KIT.P.bb(), {id:"mq", n:"Gas sensor MQ-135 module", short:"MQ-135", m:"mq", w:"It feels many gases. It cannot say which one."}, KIT.P.lcd(), {id:"leds", n:"LEDs: green, yellow, red", q:"3", short:"3 LEDs", m:"led", o:{c:"green"}, w:"Good, not so good, bad."}, KIT.P.res("220", "3", "One for each light. Colours: red, red, brown."), KIT.P.buzz(), KIT.P.jump("15", "7 wires pin to hole and 8 wires pin to pin.")],
  tools:["A computer with a USB port", "Hand gel or perfume for the test"],
  put:{uno:{m:"uno", at:[-21, 0, 8]}, bb:{m:"bb", at:[14, 0, 8]}, lcd:{m:"lcd", at:[-10, 0, -22]}, mq:{m:"mq", at:[24, 0, -20]}, ...Object.fromEntries(L.flatMap(([k, c, n]) => [[k, {m:"led", o:{c}, h:[`bb.e${n}`, `bb.e${n + 1}`]}], ["r" + k, {m:"res", o:{v:"220"}, h:[`bb.a${n + 1}`, `bb.B-${n + 1}`]}]])), bz:{m:"buzz", h:["bb.e22", "bb.e25"]}, gel:{m:"gel", at:[36, 0, -20], fix:1}},
  nm:{g:"green light", y:"yellow light", r:"red light", bz:"buzzer"},
  make:{gel() { const {G, cyl, box, decal, label} = M3, g = G(); cyl(g, 5, 16, 0xffffff, 0, 8, 0); cyl(g, 1.6, 4, 0x1f5fd6, 0, 18, 0); box(g, 7, 1.6, 2.4, 0x1f5fd6, -2, 20, 0); decal(g, 7, 5, label("GEL", 200, 140, "#1f5fd6", "#fff", 80), 0, 9, 5.02, "front"); return g; }},
  code:{test:{file:"air_test", about:["It shows the number of the sensor. Bigger number = more gas."]}, main:{file:"air_quality", about:["The first **2 minutes** the sensor warms up. The screen counts down.", "Then it remembers the air of now as **clean air**. So start it in fresh air.", "**GOOD** and **BAD** are limits: 130 means 30 % more gas than clean air."]}},
  steps:[
    {t:"Put the boards on the table", do:[["put", "uno", "Arduino on the left."], ["put", "bb", "Breadboard on the right."], ["w", "uno.5V", "bb.T+1", "red"], ["w", "uno.GND3", "bb.T-1", "black"], ["w", "uno.GND", "bb.B-1", "black", "A second minus line, for the lights."]]},
    {t:"Connect the gas sensor", s:"We do not use the pin DO.", do:[["put", "mq", "Put the sensor behind the breadboard. Nothing may touch the metal head."], ["w", "bb.T+22", "mq.VCC", "red"], ["w", "bb.T-23", "mq.GND", "black"], ["w", "uno.A0", "mq.AO", "yellow"]]},
    KIT.app(),
    {t:"First test: smell the air", do:[...KIT.code("test"), ["ide", "ser", {c:"test", lines:["118", "117", "118", "with hand gel near:", "290", "402", "455"]}]], code:"test", ok:"The number goes up when hand gel is near.", fix:[["The number is always 0 or 1023", "Check the yellow wire: it goes from **AO** to **A0**."]], w:"A new sensor must stay on for 24 hours one time before the numbers are good."},
    {t:"Add the three lights", do:[["unplug", "uno"], ...L.flatMap(([k, c, n]) => [["put", k, `${c[0].toUpperCase() + c.slice(1)} LED: long leg in **e${n}**, short leg in **e${n + 1}**.`], ["put", "r" + k, `Resistor 220 ohm: **a${n + 1}** and the **blue \u2212 line** in front.`]])]},
    {t:"Connect the lights and the buzzer", do:[["w", "uno.8", "bb.b4", "green"], ["w", "uno.9", "bb.b10", "yellow"], ["w", "uno.10", "bb.b16", "red"], ["put", "bz", "Buzzer: the leg with **+** (the long leg) in **e22**, the other leg in **e25**."], ["w", "uno.6", "bb.a22", "purple"], ["w", "bb.a25", "bb.B-25", "black"]]},
    {t:"Connect the screen", do:[["put", "lcd", "Put the screen behind the Arduino."], ["w", "bb.T-7", "lcd.GND", "black"], ["w", "bb.T+8", "lcd.VCC", "red"], ["w", "uno.A4", "lcd.SDA", "green"], ["w", "uno.A5", "lcd.SCL", "blue"]]},
    {t:"Send the real code", do:[["usb", "uno"], KIT.LIB.lcd, ...KIT.code("main"), ["act", "warm", "The screen counts down for 2 minutes. Keep it in fresh air now.", 5, {on:["lcd"], v:[-10, 32]}]], code:"main", fix:[["The screen is blue but empty", "Turn the small screw behind the screen. If this does not help, change **0x27** to **0x3F**."]]},
    {t:"Test it", do:[["act", "gel", "Open the hand gel near the sensor. The light goes from green to yellow to red, and it beeps.", 9, {on:["bb", "lcd", "mq"], v:[-8, 40]}]], ok:"After some fresh air the light is green again.", fix:[["It is always red", "It started in bad air. Press the red **reset** button of the Arduino in fresh air and wait 2 minutes."], ["It is too sensitive", "Make **GOOD** and **BAD** bigger in the code, for example 150 and 200."]]}],
  more:"a small fan that turns on when the air is bad.",
  pose(x) { x.set("g", 1); x.lcd("lcd", "Air: 104 %", "Good"); },
  acts:{warm(k, x) { x.lcd("lcd", "Warming up...", Math.max(0, Math.round(120 * (1 - k))) + " seconds"); },
    gel(k, x, t) { const n = x.E(t, .4, 1.6) - x.E(t, 5.6, 6.6), p = Math.round(102 + 130 * (x.E(t, 1.4, 4) - x.E(t, 6, 8.6))); x.show("gel", n > .02); x.w("gel").position.x = 60 - 26 * n; const s = p < 130 ? 0 : p < 180 ? 1 : 2; x.set("g", s == 0); x.set("y", s == 1); x.set("r", s == 2); x.set("bz", s == 2 && t % .6 < .35, t); x.lcd("lcd", "Air: " + p + " %", ["Good", "Not so good", "Open a window!"][s]); x.tag("s", ["good", "not so good", "bad air"][s], ["g", "y", "r"][s], ["yes", "say", "no"][s]); }}
});
}
