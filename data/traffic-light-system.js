PROJECT({
  id:"traffic-light-system", name:"Traffic Light System", lv:1, ord:1, time:"45 minutes",
  line:"Three lights that change like a real street, with a button to cross.",
  lead:"You build a small traffic light. It goes green, yellow, red, again and again. At the end you add a button: press it and the cars must stop.",
  parts:[KIT.P.uno("The brain. It turns the lights on and off."), KIT.P.bb(), {id:"red", n:"Red LED (5 mm)", short:"Red LED", m:"led", o:{c:"red"}, w:"Stop."}, {id:"yel", n:"Yellow LED (5 mm)", short:"Yellow LED", m:"led", o:{c:"yellow"}, w:"Careful, it will be red soon."}, {id:"gre", n:"Green LED (5 mm)", short:"Green LED", m:"led", o:{c:"green"}, w:"Go."}, KIT.P.res("220", "3", "They protect the lights. Colours: red, red, brown."), {id:"btn", n:"Push button (6 mm)", short:"Button", m:"btn", w:"For people who want to cross."}, KIT.P.jump("6", "Pin to pin wires.")],
  tools:["A computer with a USB port"],
  put:{uno:{m:"uno", at:[-21, 0, 0]}, bb:{m:"bb", at:[14, 0, 0]}, red:{m:"led", o:{c:"red"}, h:["bb.e4", "bb.e5"]}, yel:{m:"led", o:{c:"yellow"}, h:["bb.e10", "bb.e11"]}, gre:{m:"led", o:{c:"green"}, h:["bb.e16", "bb.e17"]}, r1:{m:"res", o:{v:"220"}, h:["bb.a5", "bb.B-5"]}, r2:{m:"res", o:{v:"220"}, h:["bb.a11", "bb.B-11"]}, r3:{m:"res", o:{v:"220"}, h:["bb.a17", "bb.B-17"]}, btn:{m:"btn", h:["bb.e22"]}},
  nm:{red:"red LED", yel:"yellow LED", gre:"green LED"},
  code:{main:{file:"traffic_light", about:["**Pins:** red is on 10, yellow on 9, green on 8, the button on 2.", "**setup()** runs one time. It tells the Arduino which pins are lights.", "**loop()** runs again and again: green 5 seconds, yellow 2 seconds, red 5 seconds.", "**waitTime()** waits, but it still looks at the button."]}},
  steps:[
    {t:"Understand the breadboard", s:"The holes are connected inside. This is the most important thing to know.", v:[-10, 58], do:[
      ["put", "bb", "Put the breadboard on the table. The **red +** and **blue \u2212** lines are on the long sides."],
      ["act", "strip", "Look at number **5**. The holes **a5, b5, c5, d5, e5** are one group: they are connected inside.", 5, {at:[4, 3, 2], r:13, v:[-6, 62]}],
      ["act", "rail", "All the holes of the **blue \u2212 line** are connected too. The same for the red + line.", 5, {at:[14, 3, 8], r:19, v:[-4, 60]}],
      ["put", "uno", "Put the Arduino on the left side of the breadboard."]]},
    {t:"Put in the three lights", s:"An LED has a **long leg** (+) and a **short leg** (\u2212). It only works in one direction.", do:[
      ["put", "red", "Red LED: long leg in **e4**, short leg in **e5**."], ["put", "yel", "Yellow LED: long leg in **e10**, short leg in **e11**."], ["put", "gre", "Green LED: long leg in **e16**, short leg in **e17**."]], ok:"Three LEDs in one line. All the long legs are on the left side."},
    {t:"Protect the lights", s:"Without a resistor an LED takes too much power and dies. A resistor has no direction, both sides are the same.", do:[
      ["put", "r1", "Resistor **220 ohm**: one leg in **a5** (same group as the short leg of the red LED), the other leg in the **blue \u2212 line**."], ["put", "r2", "Second resistor: **a11** and the **blue \u2212 line**."], ["put", "r3", "Third resistor: **a17** and the **blue \u2212 line**."]]},
    {t:"Connect the Arduino", s:"Four wires, one by one.", w:"The USB cable must be out while you connect wires.", do:[
      ["w", "uno.GND", "bb.B-1", "black", "GND means minus."], ["w", "uno.10", "bb.b4", "red"], ["w", "uno.9", "bb.b10", "yellow"], ["w", "uno.8", "bb.b16", "green"],
      ["look", ["bb"], "Check: every wire is in the same number as the **long leg** of its light.", {tags:[["4", "bb.b4"], ["10", "bb.b10"], ["16", "bb.b16"]], rings:["bb.b4", "bb.b10", "bb.b16"]}]]},
    KIT.app(),
    {t:"Send the code", s:"Now the Arduino learns what to do.", do:KIT.code("main").concat([["act", "run", "The lights start to work: green, yellow, red.", 9, {on:"bb"}]]), code:"main", ok:"Green 5 seconds, yellow 2 seconds, red 5 seconds, and again.", fix:[["One light is always off", "Turn this LED around: the long leg must be on the side of the coloured wire."], ["No light works", "Check the black wire from **GND** to the **blue \u2212 line**, and check that the resistors are in the same blue line."], ["The wrong light turns on", "Two wires are swapped. Red is pin **10**, yellow is pin **9**, green is pin **8**."]]},
    {t:"Add the button to cross", s:"The code already knows the button. You only have to connect it.", do:[
      ["unplug", "uno"], ["put", "btn", "Put the button over the middle gap: legs in **e22**, **e24**, **f22** and **f24**. Push until it clicks.", {pins:["bb.e24", "bb.f22", "bb.f24"]}], ["w", "uno.2", "bb.a22", "blue"], ["w", "bb.a24", "bb.B-23", "black", "This short wire connects the button to minus."], ["usb", "uno"]]},
    {t:"Test your traffic light", s:"Press the button when the light is green.", do:[["act", "cross", "Press the button. The cars get yellow, then red, and people can cross.", 9, {on:"bb"}]], ok:"After you press, the light goes yellow and then red very fast.", fix:[["The button does nothing", "Turn the button a quarter turn and put it back. The legs must be in **22** and **24**."], ["The light is always red", "The blue wire and the black wire are in the same group. Blue is in **a22**, black is in **a24**."]]}],
  more:"a second traffic light for people, or a small buzzer that beeps when they can cross.",
  pose(x) { x.set("gre", 1); },
  acts:{
    strip(k, x) { const n = "edcba"; for (let i = 0; i < 5; i++) if (k > .1 + i * .12) { x.ring("s" + i, "bb." + n[i] + "5"); } x.tag("n", "group 5", "bb.a5"); },
    rail(k, x) { let n = 0; for (let i = 1; i < 30; i++) if (i % 6) { if (k > .05 + n * .022) x.ring("r" + i, "bb.B-" + i); n++; } x.tag("m", "one long line", "bb.B-15"); },
    run(k, x, t) { const u = t % 9; x.set("gre", u < 4); x.set("yel", u >= 4 && u < 6); x.set("red", u >= 6); x.tag("s", u < 4 ? "GO" : u < 6 ? "careful" : "STOP", u < 4 ? "gre" : u < 6 ? "yel" : "red", u < 4 ? "yes" : u < 6 ? "say" : "no"); },
    cross(k, x, t) { x.press("btn", Math.max(0, 1 - Math.abs(t - 2.2) * 1.4)); x.set("gre", t < 2.6 || t > 8.4); x.set("yel", t >= 2.6 && t < 4.4); x.set("red", t >= 4.4 && t <= 8.4); x.tag("s", t < 2.6 ? "GO" : t < 4.4 ? "careful" : t < 8.4 ? "STOP, people cross" : "GO", t < 2.6 || t > 8.4 ? "gre" : t < 4.4 ? "yel" : "red", t < 2.6 || t > 8.4 ? "yes" : t < 4.4 ? "say" : "no"); }}
});
