PROJECT({
  id:"weather-station", name:"Weather Station", lv:1, ord:3, time:"1 hour",
  line:"A small screen that shows the temperature and the humidity of your room.",
  lead:"The sensor feels the air. The screen shows the temperature, the humidity, and one word that says how the air is.",
  parts:[KIT.P.uno(), KIT.P.bb("It gives 5V to the sensor and the screen."), {id:"dht", n:"DHT11 sensor module (3 pins)", short:"DHT11", m:"dht", w:"It feels temperature and humidity. The module with 3 pins is easier than the sensor with 4 legs."}, KIT.P.lcd(), KIT.P.jump("9", "7 wires pin to hole and 2 wires pin to pin.")],
  tools:["A computer with a USB port", "A small screwdriver for the contrast of the screen"],
  put:{uno:{m:"uno", at:[-21, 0, 7]}, bb:{m:"bb", at:[14, 0, 7]}, dht:{m:"dht", at:[25, 0, -20]}, lcd:{m:"lcd", at:[-6, 0, -24]}},
  code:{test:{file:"weather_test", about:["It reads the sensor every 2 seconds and sends the numbers to your computer."]}, main:{file:"weather_station", about:["**Line 1** of the screen is the temperature, **line 2** is the humidity.", "**feeling()** chooses the word: Cold, Nice, Hot, Dry or Wet.", "If the screen stays empty, change **0x27** to **0x3F**. Some screens have this other address."]}},
  steps:[
    {t:"Put the boards on the table", do:[["put", "uno", "Arduino on the left."], ["put", "bb", "Breadboard on the right."], ["w", "uno.5V", "bb.T+1", "red", "The red line has 5V now."], ["w", "uno.GND3", "bb.T-1", "black", "The blue line is minus now."]]},
    {t:"Connect the sensor", s:"Look at the names on your sensor. Some shops print them in another order: always follow the **name**, not the place.", do:[["put", "dht", "Put the DHT11 behind the breadboard, pins to you."], ["w", "bb.T-21", "dht.-", "black"], ["w", "bb.T+23", "dht.+", "red"], ["w", "uno.2", "dht.S", "yellow", "This wire carries the numbers."]]},
    KIT.app(),
    {t:"Install two libraries", s:"A library is ready code from other people. You install it only one time.", do:[KIT.LIB.dht, KIT.LIB.lcd]},
    {t:"First test: read the air", s:"Before the screen, we check that the sensor works.", do:[...KIT.code("test"), ["ide", "ser", {c:"test", lines:["Temperature 22.4  Humidity 48", "Temperature 22.5  Humidity 48", "Temperature 22.5  Humidity 49"]}]], code:"test", ok:"New numbers every 2 seconds.", fix:[["It says: sensor not found", "Check the yellow wire (pin **2**) and that + and \u2212 are not swapped."], ["Strange letters in the Serial Monitor", "Choose **9600 baud**."]]},
    {t:"Connect the screen", s:"The screen needs only four wires. The names are on the small black board behind it.", do:[["unplug", "uno"], ["put", "lcd", "Put the screen behind the Arduino. The four pins are on the left side."], ["w", "bb.T-7", "lcd.GND", "black"], ["w", "bb.T+8", "lcd.VCC", "red"], ["w", "uno.A4", "lcd.SDA", "green"], ["w", "uno.A5", "lcd.SCL", "blue"]]},
    {t:"Send the real code", do:[["usb", "uno"], ...KIT.code("main"), ["act", "show", "The screen turns on and shows the weather of your room.", 6, {on:"lcd", v:[-6, 30]}]], code:"main", fix:[["The screen is blue but empty", "Turn the small blue screw behind the screen with a screwdriver until you see letters."], ["Still empty", "Change **0x27** to **0x3F** in the code and upload again."]]},
    {t:"Test it", do:[["act", "warm", "Put your finger on the sensor. The temperature goes up slowly.", 8, {on:["lcd", "dht"], v:[-8, 36]}]], ok:"The numbers change after 10 to 20 seconds. The DHT11 is slow, this is normal.", fix:[["The number is 2 degrees wrong", "This is normal for a DHT11. Keep it away from the Arduino, because the board gets warm."]]}],
  more:"a second sensor outside the window, or a DHT22 sensor that is more exact.",
  pose(x) { x.lcd("lcd", "Temp   22.5 C", "Hum    48 % Nice"); },
  acts:{show(k, x) { const n = Math.floor(k * 40); x.lcd("lcd", "Temp   22.5 C".slice(0, n), "Hum    48 % Nice".slice(0, Math.max(0, n - 10))); },
    warm(k, x) { const T = (22.5 + 5.2 * x.E(k, .25, .95)).toFixed(1); x.hand([25, 4, -20], 1 - x.E(k, 0, .15) + x.E(k, .9, 1), 1.3); x.lcd("lcd", `Temp   ${T} C`, `Hum    ${48 + Math.round(9 * x.E(k, .3, 1))} % ${T > 26 ? "Hot" : "Nice"}`); x.tag("t", T + " C", "dht"); }}
});
