#include "esp_camera.h"
#include <WiFi.h>
#include <WebServer.h>

const char* NAME = "RobotCam";
const char* PASSWORD = "change-me-123";

const int IN1 = 14;
const int IN2 = 15;
const int IN3 = 13;
const int IN4 = 12;
const unsigned long SAFE_TIME = 800;

WebServer server(80);
unsigned long lastCommand = 0;

const char PAGE[] = R"HTML(
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
<title>RobotCam</title>
<style>
body { margin: 0; background: #14171f; text-align: center; font: 20px sans-serif; }
img { width: 100%; max-width: 640px; display: block; margin: 0 auto 12px; }
.pad { display: grid; grid-template-columns: repeat(3, 90px); gap: 10px; justify-content: center; }
button { height: 80px; font-size: 32px; border: 0; border-radius: 14px; background: #ffd84a; touch-action: none; user-select: none; -webkit-user-select: none; }
button:active { background: #ff9f43; }
</style>
</head>
<body>
<img id="video">
<div class="pad">
<span></span><button data-go="F">&#9650;</button><span></span>
<button data-go="L">&#9664;</button><button data-go="S">&#9632;</button><button data-go="R">&#9654;</button>
<span></span><button data-go="B">&#9660;</button><span></span>
</div>
<script>
const video = document.getElementById("video");
const next = () => video.src = "/photo?" + Date.now();
video.onload = next;
video.onerror = () => setTimeout(next, 500);
next();
let timer;
const go = letter => fetch("/go?to=" + letter).catch(() => {});
const stop = () => { clearInterval(timer); go("S"); };
document.querySelectorAll("button").forEach(button => {
  button.onpointerdown = () => {
    clearInterval(timer);
    go(button.dataset.go);
    timer = setInterval(() => go(button.dataset.go), 300);
  };
  button.onpointerup = stop;
  button.onpointercancel = stop;
  button.onpointerleave = stop;
  button.oncontextmenu = event => event.preventDefault();
});
</script>
</body>
</html>
)HTML";

void drive(int left, int right) {
  digitalWrite(IN1, left > 0);
  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0);
  digitalWrite(IN4, right < 0);
}

bool startCamera() {
  camera_config_t config = {};
  config.ledc_channel = LEDC_CHANNEL_0;
  config.ledc_timer = LEDC_TIMER_0;
  config.pin_d0 = 5;
  config.pin_d1 = 18;
  config.pin_d2 = 19;
  config.pin_d3 = 21;
  config.pin_d4 = 36;
  config.pin_d5 = 39;
  config.pin_d6 = 34;
  config.pin_d7 = 35;
  config.pin_xclk = 0;
  config.pin_pclk = 22;
  config.pin_vsync = 25;
  config.pin_href = 23;
  config.pin_sccb_sda = 26;
  config.pin_sccb_scl = 27;
  config.pin_pwdn = 32;
  config.pin_reset = -1;
  config.xclk_freq_hz = 20000000;
  config.pixel_format = PIXFORMAT_JPEG;
  config.frame_size = FRAMESIZE_VGA;
  config.jpeg_quality = 14;
  config.fb_count = 2;
  config.fb_location = CAMERA_FB_IN_PSRAM;
  config.grab_mode = CAMERA_GRAB_LATEST;
  return esp_camera_init(&config) == ESP_OK;
}

void sendPage() {
  server.send(200, "text/html", PAGE);
}

void sendPhoto() {
  camera_fb_t* photo = esp_camera_fb_get();
  if (!photo) {
    server.send(503, "text/plain", "no photo");
    return;
  }
  server.send_P(200, "image/jpeg", (const char*)photo->buf, photo->len);
  esp_camera_fb_return(photo);
}

void go() {
  String letter = server.arg("to");
  if (letter == "F") drive(1, 1);
  else if (letter == "B") drive(-1, -1);
  else if (letter == "L") drive(-1, 1);
  else if (letter == "R") drive(1, -1);
  else drive(0, 0);
  lastCommand = millis();
  server.send(200, "text/plain", "ok");
}

void setup() {
  Serial.begin(115200);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  drive(0, 0);

  if (!startCamera()) {
    Serial.println("Camera error");
    return;
  }

  WiFi.softAP(NAME, PASSWORD);
  server.on("/", sendPage);
  server.on("/photo", sendPhoto);
  server.on("/go", go);
  server.begin();
  Serial.println("Ready: open 192.168.4.1");
}

void loop() {
  server.handleClient();
  if (millis() - lastCommand > SAFE_TIME) {
    drive(0, 0);
  }
}
