{
const C = KIT.car();
PROJECT(KIT.carP(C, {
  id:"obstacle-avoiding-robot", name:"Obstacle Avoiding Robot", lv:3, ord:1, time:"4 hours",
  line:"It drives alone, sees a wall, looks left and right, and takes the free way.",
  lead:"Your first robot that thinks alone. It drives forward. When something is in front, it stops, turns its head left and right, and goes where there is more space.",
  parts:[KIT.P.sonar("1", "The eyes of the robot."), KIT.P.servo("1", "The neck. It turns the eyes left and right."), {id:"hold", n:"Holder for the HC-SR04", short:"Sensor holder", m:"holder", w:"A small plastic holder that fits on the servo. You can also make it from cardboard and hot glue."}, KIT.P.jump("17", "7 wires pin to pin and 10 wires pin to hole.")],
  put:{sv:{m:"sg90", at:[-2.1, 18.4, -36.5], plug:[-15, 18.4, -34], rest:0}, eye:{m:"sr04", on:"sv", horn:1, at:[0, 1, 0], ry:180, mv:1}, wall:{m:"card", o:{w:50, h:30, d:4, c:0xb4552e}, at:[0, 0, -130], fix:1}, wall2:{m:"card", o:{w:4, h:30, d:60, c:0x8a5a2b}, at:[-62, 0, -90], fix:1}},
  nm:{sv:"servo", eye:"distance sensor"},
  make:{holder() { const {G, box} = M3, g = G(); box(g, 9, .6, 6, 0x24262b, 0, .3, 0); box(g, 20, 9, .6, 0x24262b, 0, 5, -2); return g; }},
  code:{zero:{file:"neck_servo_start"}, main:{file:"obstacle_robot", about:["**lookAt(angle)** turns the head and measures. 90 is the middle, 160 is left, 20 is right.", "Nearer than **25 cm**: stop, go back a little, look left, look right, turn to the side with more space.", "**SPEED** is the speed. Use 130 for a small room."]}},
  steps:[C.body, C.boards, C.motors, C.power, C.control, KIT.app(), C.test,
    {t:"Connect the neck", s:"The servo is a small motor for the head. It gets its power from the driver, because the Arduino is too weak for motors.", v:[-24, 46], do:[["put", "sv", "Stick the servo at the front, in the middle. The white wheel looks up.", {glue:[[-8, 19, -35]]}], ["w", "sv.G", "bb.b4", "black"], ["w", "sv.V", "drv.5V", "red", "The screw **5V** of the driver gives power."], ["w", "sv.S", "uno.9", "orange"]]},
    {t:"Turn the neck to the middle", s:"The servo must be in the middle before the eyes go on it.", v:[-24, 40], do:[["usb", "uno"], ...KIT.code("zero"), ["unplug", "uno"], ["on", "box"], ["act", "zero", "The servo turns to the middle (90 degrees) and stops.", 3, {on:"sv"}], ["off", "box"]], code:"zero", fix:[["The servo does not move", "The battery box must be ON: the servo takes its power from there."]]},
    {t:"Put on the eyes", v:[-24, 40], do:[["put", "eye", "Put the sensor in its holder and screw it on the servo. The eyes look to the **front**, the pins look **up**."], ["w", "bb.b2", "eye.VCC", "red"], ["w", "uno.11", "eye.TRIG", "blue"], ["w", "uno.12", "eye.ECHO", "green"], ["w", "bb.c4", "eye.GND", "black"], ["act", "nod", "Leave the wires long. Turn the head with the code only, not by hand.", 4, {on:["sv", "eye"], r:22}]]},
    {t:"Send the real code", do:[["usb", "uno"], ...KIT.code("main"), ["unplug", "uno", "Pull the USB cable out, or the robot pulls your computer."]], code:"main"},
    {t:"Let it drive", s:"Put the robot on the floor and take away small things.", do:[["on", "box"], ["act", "avoid", "It sees the wall, stops, looks left and right, and turns to the free side.", 12, {at:[4, 6, -56], r:74, v:[-24, 42]}]], ok:"It stops about 25 cm before the wall and turns.", fix:[["It hits the wall", "Make the speed smaller, or change **25** to **35**."], ["It turns in circles", "The sensor sees its own wires or the floor. Move the wires, and turn the sensor a little up."], ["It turns to the wrong side", "Swap the numbers 160 and 20 in the code."]]}],
  more:"lights that show left and right, or a small buzzer that beeps when it stops.",
  thumb:{act:["avoid", 2.2], on:["plate", "eye", "wall"], v:[-122, 24], z:.8},
  acts:{zero(k, x) { x.turn("sv", 50 * (1 - x.E(k, .1, .5))); x.tag("a", k > .5 ? "middle: 90 degrees" : "turning", "sv", k > .5 ? "yes" : "say"); },
    nod(k, x) { x.turn("sv", Math.sin(k * 6.283) * 60); x.rewire(); },
    avoid(k, x, t) { x.show("wall"); x.show("wall2"); const a = x.E(t, 0, 2.6), b = x.E(t, 3, 3.6), l = x.E(t, 4, 4.7) - x.E(t, 5.2, 6), r = x.E(t, 5.2, 6) - x.E(t, 6.5, 7.2), T = x.E(t, 7.6, 8.8), g = x.E(t, 9, 11.8); const z = -62 * a + 14 * b, h = -T * 1.45; KIT.move(x, Math.sin(-h) * 95 * g, z - Math.cos(h) * 95 * g, h, 62 * a - 14 * b + 95 * g + 30 * T, 62 * a - 14 * b + 95 * g - 30 * T); x.turn("sv", 70 * l - 70 * r); x.rewire(); x.wave("eye", t > 1 && t < 7.4, t, 14); x.tag("s", t < 2.6 ? "free, go" : t < 3.8 ? "wall! stop" : t < 5.2 ? "left: 40 cm" : t < 7.2 ? "right: 150 cm" : "go right", "eye", t < 2.6 || t > 7.2 ? "yes" : t < 3.8 ? "no" : "say"); }}
}));
}
