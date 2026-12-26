import { ExplainerStage } from "/core/runtime/stage.js";
import { lerp, clamp, createRng } from "/core/runtime/motion.js";
const D = 1562 / 30,
  PI = Math.PI,
  tau = 2 * PI,
  { sin, cos, abs, sqrt } = Math;
const logo = new Image();
logo.src = "Intuitively.svg";
await Promise.all([
  document.fonts.load("800 64px Manrope"),
  document.fonts.load("italic 400 90px Instrument"),
  logo.decode(),
]);
const st = new ExplainerStage({
  id: "S13-Cut03",
  title: "The shortcut",
  aspect: "9:16",
  duration: D,
  fps: 30,
  bg: "#431329",
});
const c = st.ctx;
const black = "#210f19",
  ink = "#431329",
  merlot = "#781638",
  cherry = "#db2544",
  orange = "#ff722f",
  peach = "#ffb153",
  lemon = "#ffe89a",
  ivory = "#fffae6",
  shade = "#ebba7a",
  gold = "#ffda39",
  tan = "#ff672e",
  char = "#39202a",
  skin = "#ffbb7b",
  burnt = "#bc4b37";
const rnd = createRng(1303);
let t = 0;
const fix = (x) => Math.max(0, Math.min(x, 1)),
  lin = (a, b, q = t) => fix((q - a) / (b - a)),
  ease = (u) => u * u * (3 - 2 * u),
  e = (a, b, q = t) => ease(lin(a, b, q)),
  rise = (a, d = 0.4) => 1 - (1 - lin(a, a + d)) ** 3;
const pulse = (at, len) => sin(PI * lin(at, at + len));
const save = () => c.save(),
  back = () => c.restore();
function at(x, y, s = 1, a = 0, sy = s) {
  save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, sy);
}
function alpha(a) {
  save();
  c.globalAlpha *= fix(a);
}
function paint(f, b, w = 3, p) {
  if (f) {
    c.fillStyle = f;
    p ? c.fill(p) : c.fill();
  }
  if (b) {
    c.strokeStyle = b;
    c.lineWidth = w;
    p ? c.stroke(p) : c.stroke();
  }
}
function shape(d, f, b, w) {
  paint(f, b, w, new Path2D(d));
}
function line(x, y, X, Y, b, w = 4) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  paint(null, b, w);
}
function box(x, y, w, h, r, f, b, l) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  paint(f, b, l);
}
function oval(x, y, w, h, f, b, l) {
  c.beginPath();
  c.ellipse(x, y, Math.max(0.01, w), Math.max(0.01, h), 0, 0, tau);
  paint(f, b, l);
}
function dot(x, y, r, f, b, w) {
  oval(x, y, r, r, f, b, w);
}
function label(s, x, y, size, col = ivory, maxWidth = 850, serif = false, align = "center") {
  st.drawText(s, x, y, {
    family: serif ? "Instrument" : "Manrope",
    style: serif ? "italic" : "normal",
    weight: serif ? 400 : 800,
    size,
    color: col,
    align,
    baseline: "middle",
    maxWidth,
  });
}
function title(s, y = 340, col = ivory, w = 830, sz = 118) {
  label(s, 521, y, sz, col, w, true);
}
function tick(x, y, s, color) {
  at(x, y, s);
  shape("M-22 0l16 15 32-36", null, color, 10);
  back();
}
function spark(x, y, s, col = ivory) {
  at(x, y, s);
  shape("M0 -18Q2 -2 15 0Q2 2 0 18Q-2 2 -15 0Q-2 -2 0 -18Z", col);
  back();
}
function stripes(x, y, w, h, col = gold, base = black) {
  save();
  box(x, y, w, h, 8, base);
  c.clip();
  for (let a = x - h; a < x + w; a += h * 1.24)
    shape("M" + a + " " + y + "h" + h * 0.62 + "l" + -h * 0.6 + " " + h + "h" + -h * 0.62 + "Z", col);
  back();
}
function flag(x, y, w, h, n = 8) {
  box(x, y, w, h, 1, ivory);
  for (let j = 0; j < 2; j++)
    for (let i = j; i < n; i += 2) box(x + (i * w) / n, y + (j * h) / 2, w / n + 0.2, h / 2 + 0.3, 0, ink);
}
function wheel(x, y, r, rot = 0) {
  at(x, y, r / 100, rot);
  dot(0, 0, 100, black);
  dot(0, 0, 91, null, char, 7);
  dot(0, 0, 68, orange, ink, 5);
  dot(0, 0, 56, merlot);
  for (let j = 0; j < 6; j++) {
    c.rotate(PI / 3);
    shape("M-7 -10L-10 -56L7 -60L13 -12Z", lemon);
    dot(0, -79, 3, cherry);
  }
  dot(0, 0, 24, peach, black, 4);
  dot(0, 0, 14, gold, cherry, 3);
  back();
}
// The body sits on its suspension independently of the hubs.
function coupe(x, y, s, rot = 0, bob = 0, wire = 0) {
  at(x, y, s);
  oval(-2, 99, 338, 24, "#16061090");
  at(0, bob);
  shape("M-299 26L-310 -38H-278L-241 28Z", black);
  box(-350, -60, 116, 27, 7, orange, black, 6);
  shape(
    "M-332 28L-308 -10L-209 -36L-117 -107Q-96 -123 19 -119Q67 -118 95 -98L184 -38L286 -21Q332 -16 344 33L339 65L-315 65Q-349 63 -332 28Z",
    ivory,
    black,
    8,
  );
  shape("M-324 32H342L341 65H-319Q-340 59 -324 32", shade);
  shape("M-183 -37L-108 -95Q-89 -108 24 -104Q59 -103 83 -86L149 -36Z", ink, black, 6);
  shape("M-150 -43L-99 -88Q-88 -97 -57 -96L-79 -43ZM-21 -96H31L91 -43H38Z", cherry);
  shape("M43 -93L75 -83L128 -44H101Z", orange);
  line(-50, -102, -60, -37, ivory, 12);
  shape("M-330 10H292L305 25H-332Z", cherry);
  box(-342, 51, 687, 21, 8, black);
  box(-337, -6, 43, 26, 5, tan, black, 5);
  shape("M275 -14L312 -8L335 14H281Z", gold, black, 5);
  box(92, -48, 38, 20, 9, peach, ink, 4);
  box(-73, -23, 35, 8, 4, merlot);
  for (let i = 0; i < 3; i++) line(100 + 12 * i, 2, 94 + 12 * i, 25, ink, 6);
  dot(-4, 9, 51, ivory, ink, 5);
  label("13", -4, 9, 55, ink, 78);
  line(-114, 52, 115, 52, orange, 5);
  if (wire > 0) {
    alpha(wire);
    c.clip(
      new Path2D("M-332 28L-308 -10L-209 -36L-117 -107L19 -119L95 -98L184 -38L286 -21L344 33L339 65H-315Z"),
    );
    box(-380, -144, 760, 250, 0, cherry);
    for (let i = -450; i < 450; i += 44) {
      line(i, 70, i + 80, -130, peach, 2);
      line(i, 70, i - 80, -130, peach, 2);
    }
    for (let j = -116; j < 70; j += 32) line(-359, j, 359, j, lemon, 2);
    back();
  }
  back();
  for (let i of [-210, 208]) {
    dot(i, 40, 79, black);
    wheel(i, 40, 65, rot);
  }
  back();
}
function topCar(x, y, s, angle = 0) {
  at(x, y, s, angle);
  box(-79, -141, 172, 319, 54, "#17081688");
  for (let j of [-1, 1]) for (let i of [-1, 1]) box(i * 71 - 16, j * 98 - 36, 32, 72, 9, black);
  box(-76, -159, 152, 311, 45, ivory, black, 7);
  box(-60, -154, 42, 299, 10, shade);
  box(-14, -155, 28, 300, 0, cherry);
  box(20, -153, 7, 296, 0, orange);
  shape("M-63 -68Q0 -94 63 -68L48 -13H-48Z", merlot, black, 5);
  shape("M-42 64H42L57 110H-57Z", cherry, black, 6);
  for (let i of [-1, 1]) {
    box(54 * i - 11, -136, 22, 24, 9, gold, black, 3);
    box(55 * i - 12, 115, 24, 20, 4, tan, black, 3);
    box(82 * i - 14, -51, 28, 15, 6, peach, black, 4);
    box(60 * i - 6, -7, 12, 78, 6, ink);
  }
  dot(0, 24, 37, ivory, black, 4);
  label("13", 0, 24, 43, ink, 65);
  box(-90, 132, 180, 23, 6, cherry, black, 5);
  back();
}
const stars = Array.from({ length: 52 }, () => [rnd() * 1190 - 50, rnd() * 800, rnd() * 0.44 + 0.22]);
function cloud(x, y, s, f) {
  at(x, y, s);
  shape("M-220 0Q-210 -12 -146 -15Q-137 -55 -85 -39Q-37 -132 52 -55Q93 -69 123 -23Q190 -28 230 0Z", f);
  back();
}
function pine(x, y, s, f) {
  at(x, y, s);
  shape(
    "M-9 0V-31L-84 -25L-39 -103L-65 -97L-24 -165L-47 -160L0 -256L44 -163L25 -168L69 -98L38 -105L82 -25L9 -31V0Z",
    f,
  );
  back();
}
function scenery(dist, roadY = 1100) {
  box(-2200, -2000, 5400, 5200, 0, ink);
  const Y = roadY,
    offset = sin(t * 0.43);
  shape(
    "M-1800 " +
      (Y - 540) +
      " Q-170 " +
      (Y - 866) +
      " 682 " +
      (Y - 622 + 14 * offset) +
      " T2755 " +
      (Y - 850) +
      " V" +
      Y +
      " H-1800Z",
    merlot,
  );
  shape(
    "M-1800 " +
      (Y - 350) +
      " Q160 " +
      (Y - 705) +
      " 698 " +
      (Y - 510 + 15 * offset) +
      " T2755 " +
      (Y - 780) +
      " V" +
      Y +
      " H-1800Z",
    cherry,
  );
  for (let [x, y, s] of stars) spark(x + 12 * offset, y + 5 * sin(0.65 * t + s), s, orange);
  dot(817 + offset * 9, Y - 387, 148, gold);
  for (let j = 0; j < 5; j++) oval(775 + (j % 3) * 48, Y - 442 + j * 30, 9 + j * 2, 6, lemon);
  cloud(132 + 40 * cos(t * 0.4), Y - 438, 1.1, orange);
  cloud(914 + 45 * sin(t * 0.4), Y - 306, 0.97, orange);
  for (let j = 0; j < 2; j++) {
    let shift = -(dist * (0.08 + j * 0.13) + 14 * sin(t * 0.57)) % 1240;
    for (let i = -2; i <= 3; i++) {
      at(shift + i * 1240, Y - 120 + j * 90);
      shape(
        "M0 -20L115 -139L212 -101L398 -324L461 -262L515 -302L731 -106L910 -194L1001 -122L1138 -168L1240 -20V450H0Z",
        j ? cherry : orange,
      );
      shape(
        "M302 -209L398 -324L461 -262L515 -302L627 -200L518 -259L491 -209L431 -251L399 -226L385 -260Z",
        j ? orange : lemon,
      );
      shape("M397 -318L399 -226L344 -120L525 -164L738 -84L897 -160L774 -23L410 71L85 25Z", j ? merlot : cherry);
      back();
    }
  }
  for (let i = -3; i < 15; i++)
    pine(
      110 * i - ((dist * 0.34) % 110),
      Y - 46,
      0.58 + 0.12 * cos(i * PI + Math.floor((dist * 0.34) / 110) * PI),
      merlot,
    );
  box(-1900, Y - 83, 4800, 1800, 0, black);
  for (let i = -2; i <= 10; i++) box(i * 164 - (dist % 164), Y - 152, 27, 120, 5, cherry);
  box(-1300, Y - 133, 3900, 27, 5, peach);
  box(-1300, Y - 101, 3900, 15, 5, orange);
  box(-1300, Y - 34, 3900, 291, 1, char);
  box(-1300, Y - 23, 3900, 9, 1, orange);
  for (let j = 0; j < 2; j++)
    for (let i = -2; i < 8; i++) {
      let p = 245 * i - ((dist * (1 + j * 0.35)) % 245);
      box(p, Y + 90 + j * 130, 140, 10, 4, j ? orange : ivory);
    }
  box(-1300, Y + 241, 3900, 24, 0, cherry);
  for (let i = -4; i < 10; i++) {
    let x = 145 * i - ((dist * 1.5) % 145);
    shape("M" + x + " " + (Y + 242) + "h70l-24 24h-70Z", peach);
  }
}
function controller(x, y, s, press = 0, tilt = 0) {
  at(x, y, s, tilt);
  for (let i of [-1, 1])
    box(i * 125 - 54, -105 + 17 * press, 108, 60, 22, i === 1 && press > 0.5 ? gold : orange, black, 9);
  shape(
    "M-217 95Q-213 -84 -138 -81H138Q211 -81 217 95C225 194 144 159 103 75H-103C-144 159 -225 194 -217 95Z",
    shade,
    black,
    10,
  );
  shape("M-194 50Q-205 -65 -138 -72H140Q191 -61 192 57Q181 104 109 46H-114Q-178 110 -194 50", ivory);
  dot(-117, -4, 58, cherry, ink, 6);
  dot(-117 + tilt * 100, -9 - press * 10, 40, ink, black, 5);
  dot(-117 + tilt * 100, -14 - press * 10, 28, cherry);
  for (let i = 0; i < 4; i++)
    dot(
      116 + cos((tau * i) / 4) * 38,
      -4 + sin((tau * i) / 4) * 38,
      19,
      i === 0 && press > 0.5 ? gold : orange,
      ink,
      6,
    );
  box(-34, -47, 68, 18, 9, cherry);
  dot(0, 19, 15, press > 0.5 ? gold : cherry, ink, 4);
  back();
}
function raceIntro() {
  let toRoad = e(0.55, 1.59),
    turn = e(2.94, 4.15),
    y = 1080;
  scenery(345 * t + 97 * t * t, y);
  const h = 1 - e(2.75, 3.64);
  alpha(h);
  at(0, -(1 - h) * 76);
  label("Claude Opus 5.6", 523, 230, 55, gold, 650);
  title("“Make a racing game”", 358, ivory, 895, 116);
  back();
  back();
  // The underline flattens onto the course as the camera catches up.
  const drop = 410;
  let z = 0.606 + 0.36 * toRoad + 0.09 * turn;
  let x = 245 + 365 * e(-0.36, 1.23) - 152 * e(1.56, 3.42) + 102 * turn;
  let roadTop = 634 + 410 * toRoad;
  let cy = roadTop - 103 * z + 7 * sin(6 * t) * toRoad + 42 * turn;
  let a =
    Math.atan2((6 * lin(0.55, 1.59) * (1 - lin(0.55, 1.59)) * drop) / 1.04, 1400) * 0.86 -
    0.055 * sin(t * 2.4) * toRoad;
  if (t < 1.94) {
    let d = "M-350 634";
    for (let i = -20; i <= 29; i++) {
      const xx = x + 57 * i;
      d += " L" + xx + " " + (634 + 410 * e(0.55, 1.59, t + (57 * i) / 1628));
    }
    alpha(1 - e(1.56, 1.91));
    shape(d, null, black, 24);
    shape(d, null, ivory, 14);
    back();
  }
  for (let i = 0; i < 4; i++) {
    let px = x - 335 * z - 48 * (1 + sin(t * 8 + i));
    line(px, cy - 31 + i * 23, px - 111, cy - 31 + i * 23, i % 2 ? orange : ivory, 5);
  }
  at(x, cy, 1, a);
  coupe(0, 0, z, t * 10.8, 2 * sin(t * 17));
  back();
  const g = e(1.58, 2.23);
  controller(510, 2150 - 837 * g, 0.76 + 0.06 * turn, e(2.7, 3.05), -0.17 + 0.38 * turn);
  if (t > 3.4) {
    alpha(e(3.4, 4));
    title("You steer.", 357, ivory, 690, 139);
    back();
  }
}
function lab() {
  box(-1800, -1400, 4700, 4600, 0, ink);
  const d = sin(0.61 * t) * 16;
  for (let i = -1; i <= 5; i++) box(-180 + i * 302 + d, -140, 276, 1650, 15, merlot);
  for (let j = 0; j < 7; j++) for (let i = -1; i <= 14; i++) dot(i * 83 + 23 + d, 220 + j * 81, 6, "#bd3844");
  for (let side of [-1, 1]) {
    at(540 + side * 532 + d, 610 + 12 * cos(t * 0.5), side, 0, 1);
    for (let h of [0, 320]) {
      box(-185, h, 376, 18, 4, black);
      box(-185, h - 12, 376, 13, 3, orange);
      for (let i = 0; i < 3; i++) box(23 - i * 54, h - 110, 46, 97, 10, i == 1 ? orange : cherry, black, 4);
    }
    for (let j = 0; j < 2; j++) wheel(-110 + j * 110, 238, 67, 0);
    at(-108, -362, 0.81, side * 0.19 + 0.035 * sin(t));
    line(0, -410, 0, 25, black, 13);
    box(-37, -54, 74, 92, 20, orange);
    shape("M-52 0H52L134 111H-134Z", cherry, black, 7);
    oval(0, 110, 133, 25, ivory, black, 6);
    oval(0, 115, 58, 20, gold);
    back();
    back();
  }
  box(-1500, 1104, 4100, 820, 0, black);
  box(-1500, 1112, 4100, 348, 0, "#d85724");
  for (let i = 0; i < 6; i++) line(-1500, 1144 + 57 * i, 2600, 1144 + 57 * i, "#ad3522", 4);
  box(-1500, 1446, 4100, 19, 0, orange);
}
function player(x, y, s, mood = 0, look = 0, blink = 0) {
  at(x, y + 6 * sin(t * 2.8), s);
  // Work jacket and ribbed collar
  shape("M-327 422L-293 281Q-272 210 -120 181L120 181Q273 204 293 279L327 422Z", cherry, black, 10);
  shape("M-242 421L-172 223L-111 201L-129 420M242 421L172 223L111 201L129 420", peach);
  line(0, 270, 0, 420, ink, 18);
  line(0, 295, 0, 424, lemon, 5);
  box(-103, 161, 206, 111, 48, burnt, ink, 7);
  shape("M-157 167Q-70 234 0 276Q81 230 157 167L132 259L42 255L0 302L-42 255L-132 259Z", ivory, ink, 8);
  flag(54, 302, 79, 38, 4);
  at(0, 0, 1, look * 0.058 + 0.08 * mood);
  dot(0, -55, 254, black);
  shape("M-224 -18Q-267 -299 -31 -321Q251 -348 229 -17", null, peach, 29);
  for (let i of [-1, 1]) {
    oval(i * 223, 17, 55, 112, orange, black, 12);
    oval(i * 239, 15, 21, 78, peach);
    oval(i * 202, 41, 34, 50, burnt);
  }
  shape("M-200 -55Q-181 -222 -30 -213Q157 -219 200 -62L181 86Q143 198 4 206Q-144 206 -183 92Z", skin, black, 9);
  shape("M-186 -10Q-166 187 56 185Q-109 243 -179 95Z", burnt);
  shape(
    "M-190 2Q-273 -90 -202 -210Q-135 -332 31 -289Q208 -349 206 -206Q293 -204 218 -101L185 8L141 -68Q55 -86 91 -157Q11 -78 -118 -116L-146 -31Z",
    black,
  );
  shape(
    "M-187 -158Q-118 -290 44 -246Q159 -284 171 -222Q60 -242 33 -184Q-11 -138 -87 -144Q-23 -163 -10 -206Q-136 -217 -187 -158",
    cherry,
  );
  for (let i of [-1, 1]) {
    let eyeX = 86 * i,
      ey = 10 - mood * 6;
    oval(eyeX + i * 46, 82, 31, 14, tan);
    for (let j = -1; j <= 1; j++) dot(eyeX + i * 45 + j * 13, 77 + (j % 2) * 6, 3.8, burnt);
    at(eyeX, ey, 1, 0, 1 - 0.94 * blink);
    oval(0, 0, 56, 63, ivory, black, 6);
    dot(17 * look, 16 - 24 * mood, 34, "#99552b", black, 4);
    dot(18 * look, 17 - 24 * mood, 23, black);
    dot(18 * look - 9, 6 - 24 * mood, 9, ivory);
    dot(18 * look + 10, 25 - 24 * mood, 4, peach);
    back();
    at(eyeX, -65 + (i == 1 ? -15 : 21) * mood, 1, i * (0.05 - 0.28 * mood));
    shape("M-40 0Q-12 -19 43 1", null, black, 15);
    back();
  }
  shape("M-6 39L-16 65L3 68", null, burnt, 6);
  shape("M-38 113Q6 " + (148 - 42 * mood) + " 49 " + (107 - 14 * mood), null, black, 9);
  back();
  back();
}
function hand(x, y, s, side) {
  at(x, y, s * side, 0, s);
  box(-66, -30, 150, 98, 42, skin, black, 6);
  for (let i = 0; i < 3; i++) box(-69 + i * 39, -64 + i * 6, 45, 88 - i * 3, 23, skin, black, 6);
  box(30, -19, 63, 42, 22, skin, black, 6);
  back();
}
function clock(x, y, s) {
  at(x, y, s, 0.16);
  box(-18, -109, 36, 42, 6, black);
  box(-33, -120, 66, 22, 6, gold, ink, 6);
  dot(0, 0, 97, ivory, black, 10);
  dot(0, 0, 75, merlot);
  for (let j = 0; j < 12; j++) {
    line(0, -63, 0, -54, peach, 4);
    c.rotate(PI / 6);
  }
  line(0, 0, 54 * sin(3 * t), -54 * cos(3 * t), gold, 7);
  dot(0, 0, 11, ivory);
  back();
}
function plan() {
  lab();
  const push = e(7.74, 8.58),
    send = e(11.23, 12.35);
  let lean = 0.87 + 0.13 * e(5.2, 6.1);
  player(
    516,
    688 - 155 * push,
    lean - 0.26 * push,
    0,
    sin(t * 2.6) * 0.7,
    pulse(6.47, 0.17) + pulse(9.94, 0.16),
  );
  let p = e(6.63, 7.18);
  title(p < 0.5 ? "The workshop" : "Opus plans", 263, ivory, 720, 109);
  let py = 1118 - 118 * push + 580 * send;
  for (let i of [-1, 1]) {
    let u = 516 + i * (334 + 69 * push - 142 * send),
      v = py + 51 - 27 * i;
    line(516 + i * 213, 925 - 137 * push, u, v, black, 127);
    line(516 + i * 213, 925 - 137 * push, u, v, cherry, 106);
  }
  at(516, py, 0.86 + 0.21 * push - 0.5 * send, -0.065 + 0.08 * push);
  box(-409, -225, 828, 475, 20, ink);
  box(-415, -248, 830, 476, 13, ivory, ink, 6);
  for (let i = -9; i <= 9; i++) line(i * 42, -228, i * 42, 208, shade, 2);
  for (let i = -5; i <= 5; i++) line(-391, i * 41, 391, i * 41, shade, 2);
  if (t < 8.6) {
    alpha(1 - e(7.9, 8.6));
    shape("M-321 98 C-235 -175 -78 -8 49 -113 Q213 -242 329 96", null, cherry, 24);
    shape("M-321 98 C-235 -175 -78 -8 49 -113 Q213 -242 329 96", null, ivory, 3);
    coupe(-90, -98, 0.32, 0);
    flag(187, 97, 137, 53, 6);
    back();
  }
  let a = rise(8.25, 0.56),
    b = e(9.01, 9.94),
    q = rise(10.09, 0.56);
  if (a > 0) coupe(-112, -101, 0.65 * a, 0);
  if (b > 0) {
    save();
    box(-375, -14, 746 * b, 220, 0, null);
    c.clip();
    let tr =
      "M-252 65Q-195 -10 -99 50L-33 98Q3 124 138 64C337 -19 394 165 179 166H-184C-290 169 -354 109 -252 65Z";
    shape(tr, null, cherry, 44);
    c.setLineDash([17, 19]);
    shape(tr, null, ivory, 4);
    back();
  }
  if (q > 0) clock(264, -83, 1.04 * q);
  back();
  for (let i of [-1, 1]) hand(516 + i * (334 + 69 * push - 142 * send), py + 51 - 27 * i, 0.83, i);
}
function project() {
  lab();
  let a = e(11.34, 12.25),
    b = e(12.88, 13.48),
    build = e(14.48, 15.09);
  title("Claude Code", 275, ivory, 754, 119);
  at(523, 1015 + 57 * sin(t * 0.9), 1);
  // Mechanical file press
  for (let i of [-1, 1]) {
    let x = i * 358;
    box(x - 36, -356, 72, 668, 16, black);
    box(x - 20, -349, 25, 647, 8, orange);
    box(x - 48, -79, 96, 184, 10, cherry, black, 6);
    for (let j = 0; j < 3; j++) line(x - 32, -52 + 42 * j, x + 32, -52 + 42 * j, peach, 4);
  }
  box(-406, -395, 812, 122, 24, cherry, black, 10);
  stripes(-283, -358, 568, 48);
  box(-400, 245, 800, 89, 16, orange, black, 10);
  box(-372, 267, 747, 39, 12, ink);
  for (let i of [-1, 1]) dot(333 * i, -332, 18, lemon, ink, 5);
  at(0, -430 + 257 * a - 102 * build, 0.68 + 0.06 * b, 0.083 * (1 - a));
  for (let i = 2; i >= 0; i--) box(-376 + i * 15, -215 - i * 16, 752, 426, 16, i ? peach : ivory, black, 7);
  coupe(-37, -83, 0.41, 0);
  clock(260, -83, 0.55);
  for (let i = 0; i < 3; i++) {
    box(-284, 30 + i * 51, 67, 18, 9, orange);
    box(
      -190,
      30 + i * 51,
      (i === 1 ? 400 : 302) + 71 * sin(i + 1) * e(13 + i * 0.21, 13.3 + i * 0.21),
      19,
      9,
      i === 1 && b > 0.5 ? tan : cherry,
    );
  }
  back();
  shape("M-343 214V-36L-300 -85H-80L0 -18H330V214Z", orange, black, 9);
  box(-340, 2, 680, 212, 18, cherry, black, 9);
  if (build < 0.45) label("Project files", 0, 108, 67, ivory, 500);
  else {
    tick(-207, 100, 1.4, gold);
    label("Built", 49, 105, 82, ivory, 360);
  }
  for (let i of [-1, 1]) {
    const u = i * (412 - 110 * a + 139 * build);
    line(i * 798, -41, u, -125 + i * 21, black, 154);
    line(i * 798, -41, u, -125 + i * 21, orange, 132);
    box(u + (i === 1 ? 33 : -92), -203 + i * 21, 59, 152, 19, lemon, black, 7);
    hand(u, -125 + i * 21, 1.03, i);
  }
  back();
}
function rail(x, y, w, h = 82) {
  box(x - w / 2, y - h / 2 + 14, w, h, 9, black);
  box(x - w / 2, y - h / 2, w, h, 7, ivory, black, 5);
  stripes(x - w / 2 + 7, y - h / 2 + 10, w - 14, h - 22, gold, ink);
  for (let i of [-1, 1]) dot(x + i * (w * 0.5 - 17), y - 1, 5, ivory);
}
function garage() {
  lab();
  const z = e(17.12, 17.76),
    rails = e(19.42, 20.26),
    y = 995 + 63 * rails;
  title(t < 17.4 ? "Unreal Engine" : t < 19.64 ? "Blender" : "Editor script", 279, ivory, 810, 118);
  save();
  box(75, 482, 906, 830, 38, black, orange, 12);
  c.clip();
  for (let i = 0; i < 13; i++) {
    let x = 80 * i;
    line(x, 474, x, 1332, merlot, 3);
    line(60, 510 + i * 60, 1000, 510 + i * 60, merlot, 3);
  }
  for (let i of [-1, 1]) {
    let x = 528 + i * 370;
    box(x - 47, 486, 94, 742, 14, cherry, ink, 8);
    box(x - 22, 518, 45, 665, 7, merlot);
    for (let j = 0; j < 9; j++) line(x - 29, 588 + j * 59, x + 29, 588 + j * 59, orange, 4);
  }
  let lift = 235 * (1 - e(17.57, 18.69));
  let arm = 169 * e(18.86, 19.5);
  box(456, 410, 142, 278 - lift * 0.33, 12, orange, black, 8);
  box(308, 627 - lift * 0.33 - arm, 438, 60, 18, cherry, ink, 7);
  stripes(358, 641 - lift * 0.33 - arm, 338, 32);
  for (let i of [-1, 1]) {
    let x = 526 + i * 185;
    line(x, 661 - lift * 0.33 - arm, x, 826 - lift * 0.8 - arm, peach, 12);
    box(x - 38, 816 - lift * 0.8 - arm, 76, 39, 8, gold, black, 7);
  }
  box(34, y + 92, 1030, 170, 10, orange);
  box(52, y + 122, 1012, 120, 0, merlot);
  let wire = 1 - e(18.06, 19.13);
  if (z > 0) coupe(523, y - lift, 1.08 * z, 0, 0, wire);
  else {
    at(524, 874 + 50 * (1 - e(15.13, 16.7)), 0.93 + 0.16 * (1 - e(15.13, 16.7)), -0.12 * (1 - e(15.13, 16.7)));
    shape("M-264 -109L0 -238L264 -109V116L0 243L-264 116Z", orange, black, 10);
    shape("M-264 -109L0 16L264 -109V116L0 243L-264 116Z", cherry, black, 8);
    line(0, 16, 0, 239, ink, 8);
    tick(130, 62, 2.55, ivory);
    back();
  }
  for (let j = 0; j < 4; j++) {
    const k = e(20.09 + j * 0.25, 20.53 + j * 0.25);
    if (k > 0) rail(202 + 212 * j, 492 + 306 * k - 11 * pulse(20.53 + j * 0.25, 0.18), 211, 72);
  }
  back();
  if (t < 17.45) {
    alpha(1 - z);
    label("Game workshop", 524, 1231, 56, ivory, 648);
    back();
  }
}
function rules() {
  box(-1200, -1200, 3600, 4100, 0, ink);
  for (let i = -4; i < 20; i++) {
    let x = 98 * i + 17 * sin(t * 0.9),
      y = 123 * i + 13 * cos(t * 0.82);
    line(x, -50, x, 2000, "#5d2b32", 2);
    line(-1080, y, 2200, y, "#5d2b32", 2);
  }
  const press = e(25.21, 25.41),
    active = e(25.36, 25.64),
    reveal = e(22.43, 23.16),
    link = e(23.28, 24.08);
  title("Blueprints", 323, ivory, 790, 121);
  controller(500, 619, 1.12, press, -0.07 * (1 - press));
  let route = "M640 509H780Q843 509 843 571V829Q843 882 790 882H742";
  save();
  c.setLineDash([740, 740]);
  c.lineDashOffset = 740 * (1 - reveal);
  shape(route, null, orange, 12);
  c.lineDashOffset = 740 * (1 - press);
  shape(route, null, gold, 12);
  back();
  dot(645, 508 + 19 * press, 15, press > 0.5 ? gold : peach, ink, 5);
  if (reveal > 0) {
    at(499, 884, reveal);
    box(-238, -64, 476, 128, 33, active > 0.5 ? gold : cherry, black, 8);
    label("Throttle", 0, 0, 65, active > 0.5 ? black : ivory, 395);
    back();
  }
  if (link > 0) {
    line(499, 955, 499, 955 + 85 * link, active > 0.5 ? gold : peach, 12);
    at(498, 1200, link);
    wheel(0, 0, 167, Math.max(0, t - 25.42) ** 1.6 * 13);
    back();
  }
  if (press > 0) {
    alpha(press);
    spark(663, 489, 1.3, gold);
    back();
  }
}
function track(dt, fixCollision = false) {
  // At both starts the camera is locked. A common centre line and velocity put
  // the front axle just below the same stripe at contact.
  box(-1050, -1600, 3300, 5200, 0, "#dc4821");
  for (let i = 0; i < 21; i++) {
    let y = i * 104 + 21 * sin(t * 0.71);
    shape("M-900 " + y + "q680 -210 1280 0t1540 0", null, "#ee622b", 3);
  }
  let bend = "M478 2200V1105 Q478 763 824 763 H2090";
  for (let [col, w] of [
    [black, 562],
    [lemon, 522],
    [orange, 489],
    [char, 453],
  ])
    shape(bend, null, col, w);
  save();
  c.setLineDash([58, 57]);
  shape(bend, null, peach, 10);
  back();
  for (let i = 0; i < 3; i++) {
    at(407 + i * 77, 756, 1);
    shape("M-28 -45L12 0L-28 45L-6 45L39 0L-6 -45Z", gold);
    back();
  }
  for (let i of [-1, 1])
    for (let j = 0; j < 4; j++) {
      let x = i < 0 ? 62 + 58 * (j % 2) : 943 - 54 * (j % 2),
        y = 943 + 180 * j + 13 * sin(t * 0.61 + j);
      at(x, y, 1.2, 0.03 * sin(t + j));
      pine(0, 0, 1.06, ink);
      pine(20, -12, 0.85, cherry);
      back();
    }
  for (let i = 0; i < 6; i++) rail(138 + i * 178, 537, 180, 78);
  box(173, 130, 713, 84, 42, ink);
  label("Illustrated playtest", 526, 170, 46, lemon, 632);
  const hit = 1.09,
    raw = 1247 - 500 * dt;
  const ypos =
    fixCollision && dt >= hit
      ? 702 + 39 * (1 - Math.exp(-12 * (dt - hit)))
      : Math.max(356, Math.min(1250, raw));
  for (let x of [427, 529]) line(x, 1640, x, ypos + 80, "#13070e94", 16);

  topCar(478, ypos, 0.785, 0);
  if (fixCollision && dt >= hit) {
    let u = e(hit, hit + 0.31, dt);
    alpha(1 - u);
    for (let i = 0; i < 11; i++) {
      let a = (i * tau) / 11;
      line(
        478 + cos(a) * 68,
        574 + sin(a) * 33,
        478 + cos(a) * (104 + 104 * u),
        574 + sin(a) * (86 + 66 * u),
        gold,
        11,
      );
    }
    back();
  }
}
function test(fixed) {
  let dt = t - (fixed ? 36.13 : 28.36);
  track(dt, fixed);
  if (dt < 0.97) {
    alpha(1 - e(0.59, 0.96, dt));
    title(fixed ? "Same corner" : "Test drive", 366, ivory, 698, 105);
    back();
  }
  if (dt > 1.19) {
    alpha(e(1.19, 1.45, dt));
    box(241, 1114, 530, 131, 34, ink);
    label(fixed ? "Blocked" : "Passed through", 506, 1182, 63, gold, 473);
    back();
  }
}
function face() {
  lab();
  let m = e(30.59, 31.04),
    k = e(31.88, 32.67),
    pass = e(33.11, 33.79);
  at(526, 755, 1.57 - 0.47 * k);
  player(0, 0, 1, m, 0.93 - 1.59 * e(30.43, 30.84) + 0.97 * e(31.89, 32.34), pulse(31.61, 0.16));
  back();
  let py = 1282 - 178 * k - 315 * pass;
  for (let i of [-1, 1]) {
    let x = 515 + i * 310 * (0.76 + 0.24 * k - 0.57 * pass);
    line(515 + i * 248, 1126, x, py + 72, black, 126);
    line(515 + i * 248, 1126, x, py + 72, cherry, 107);
  }
  at(515, py, 0.76 + 0.24 * k - 0.57 * pass, 0.068 - 0.11 * k);
  box(-337, -195, 674, 377, 16, ivory, black, 10);
  save();
  box(-310, -169, 620, 324, 4, cherry);
  c.clip();
  box(-94, -193, 195, 399, 0, char);
  rail(0, 9, 711, 45);
  topCar(0, -76, 0.31);
  for (let i of [-1, 1]) line(42 * i, 81, 42 * i, 166, orange, 10);
  back();
  hand(-320, 70, 0.78, 1);
  hand(308, 81, 0.78, -1);
  back();
  if (t > 32.16) {
    alpha(e(32.16, 32.38));
    box(273, 190, 497, 120, 60, ink);
    label("Claude Code", 519, 250, 58, ivory, 450);
    back();
  }
}
function collision() {
  box(-1300, -900, 3800, 3550, 0, merlot);
  for (let i = -3; i <= 18; i++) {
    let dx = 16 * cos(t * 0.54 + i * 0.15);
    shape(
      "M-100 " + 138 * i + " Q" + (421 + dx) + " " + (138 * i - 140) + " 1290 " + (138 * i + 1),
      null,
      "#a02240",
      4,
    );
  }
  let change = e(34.86, 35.29);
  title("Collision", 310, ivory, 750, 122);
  rail(523, 544, 856, 100);
  line(292, 602, 292, 676, peach, 5);
  line(292, 676, 375, 676, peach, 5);
  dot(292, 602, 11, ivory);
  label("Rail", 288, 753, 52, peach, 204);
  box(374, 628, 379, 121, 41, change > 0.55 ? gold : cherry, black, 7);
  label(change > 0.54 ? "Block" : "Ignore", 562, 689, 71, change > 0.54 ? ink : ivory, 343);
  topCar(302, 1110, 1.07, 0);
  line(401, 1080, 529, 1080, peach, 5);
  dot(401, 1080, 11, ivory);
  label("Car", 299, 1331, 52, peach, 207);
  box(528, 1023, 315, 115, 40, ink, orange, 5);
  label("Block", 682, 1080, 64, ivory, 280);
  let h = 1 - e(35.3, 35.64);
  alpha(h);
  at(834 - 147 * change, 876 - 165 * change, 1 - 0.22 * pulse(35.08, 0.23), -0.25);
  shape("M0 0L0 111L29 82L56 135L78 124L52 71L95 68Z", ivory, black, 8);
  back();
  back();
  if (change > 0.55) {
    alpha(e(35.11, 35.3));
    tick(823, 677, 1.38, gold);
    back();
  }
}
function timer(x, y, v, scale = 1) {
  at(x, y, scale);
  box(-188, -60, 376, 120, 23, ink, orange, 5);
  let n = Math.floor((v + 23.15) * 100),
    str = "00:" + String(Math.floor(n / 100)).padStart(2, "0") + "." + String(n % 100).padStart(2, "0");
  // Fixed-width figures, with punctuation in its own place.
  for (let j = 0; j < 8; j++) label(str[j], -142 + j * 40, 0, 61, ivory, 39);
  back();
}
function finish() {
  const zoom = e(40.64, 42.09),
    s = 0.69 + 0.55 * zoom,
    p = e(39.93, 40.36);
  lab();
  at(525, 847, s, 0, s + 0.72 * zoom);
  box(-680, -620, 1360, 1245, 54, black, orange, 17);
  save();
  box(-640, -578, 1280, 1158, 24, merlot);
  c.clip();
  at(-540, -890, 1, 0, s / (s + 0.72 * zoom));
  let dist = 295 * (t - 38) + 468 * Math.max(0, t - 40.27),
    cy = 1030 + 23 * sin(t * 3);
  scenery(dist, 1070 + 460 * zoom);
  let carX = 374 + 156 * p + 78 * sin(t * 1.51) + 90 * e(42.82, 43.44);
  coupe(carX, cy + 460 * zoom, 0.92, dist / 62, 3 * sin(t * 14));
  if (t > 43.78 && t < 45.24) {
    let a = lin(43.78, 44.95);
    alpha(pulse(43.78, 1.46) * 0.85);
    for (let j = 0; j < 4; j++) {
      let x = 112 + a * 247 + j * 154;
      box(x, 1640, 104, 58, 8, peach, ink, 4);
      box(x + 12, 1646, 80, 46, 4, merlot);
      coupe(x + 46 + 13 * a, 1671, 0.087, 0);
    }
    back();
  }
  back();
  back();
  at(0, 0, 1, 0, s / (s + 0.72 * zoom));
  timer(0, -293, t - 38, 1 + 0.25 * pulse(45.15, 1.6));
  back();
  if (t < 39.64) {
    let z = 1 - e(39.12, 39.62);
    at(22, -57, z);
    box(-362, -100, 724, 193, 32, ivory, black, 10);
    label("Claude Code", -72, -2, 79, ink, 448);
    dot(246, -1, 51, ink);
    line(226, -22, 266, 18, ivory, 10);
    line(226, 18, 266, -22, ivory, 10);
    let m = e(38.22, 39.12);
    at(23 + m * 226, 167 - 151 * m, 0.98 - 0.25 * pulse(38.98, 0.26), -0.08);
    shape("M0 0L6 102L29 82L59 132L80 121L53 67L99 64Z", gold, black, 7);
    back();
    back();
  }
  back();
  const g = e(42.79, 43.69);
  if (g < 1) {
    controller(513, 1298 + 920 * g, 1.13, p, -0.12 + 0.14 * p);
    if (t > 41.3) {
      const v = e(41.43, 42.66);
      alpha(1 - e(42.67, 42.83));
      c.setLineDash([536, 536]);
      c.lineDashOffset = 536 * (1 - v);
      shape("M671 1199V1132Q671 1068 729 1057L760 1048", null, gold, 12);
      back();
    }
  }
  if (t < 41.34) {
    alpha(1 - e(40.67, 41.34));
    title("Race in progress", 281, ivory, 688, 103);
    back();
  }
  if (t > 41.35) {
    alpha(e(41.35, 41.84) * (1 - e(45.06, 45.47)));
    title(t < 42.93 ? "Input" : t < 43.86 ? "Motion" : "Next frame", 296, ivory, 660, 105);
    back();
  }
}
function end() {
  const d = (t - 47) * 630,
    y = 909;
  scenery(d, 1070);
  let u = e(47.14, 50.07);
  let cx = 111 + 937 * e(47.28, 50.19);
  const gate = e(47.05, 47.78),
    exit = e(49.66, 50.45);
  const top = 702 - 545 * (1 - gate) - 935 * exit;
  for (let side of [-1, 1]) {
    let gx = 523 + side * 324;
    box(gx - 22, top, 44, Math.max(1, 464 * (1 - exit)), 6, orange, black, 6);
  }
  flag(176, top, 694, 98, 14);
  coupe(cx, 1039, 0.72, d / 43);
  let l = e(48.78, 48.94),
    q = e(49.27, 49.53);
  for (const [i, atTime, target] of [
    [0, 48.65, 258],
    [1, 49.1, 652],
  ]) {
    let v = lin(atTime, atTime + 0.25);
    if (v > 0 && v < 1) {
      const xx = i ? 819 : 223;
      line(xx, 927 - 184 * v, xx + (target - xx) * v, 922 - 330 * v, gold, 11);
      dot(xx + (target - xx) * v, 922 - 330 * v, 15, gold);
    }
  }
  alpha(gate * (1 - exit));
  at(258, 486, 1 + 0.12 * pulse(48.81, 0.25));
  dot(0, 0, 98, l > 0.4 ? gold : ivory, black, 7);
  shape(
    "M-32 41V-12L-15 -28Q-6 -40 -7 -62Q21 -61 14 -21H47Q65 -20 59 3L47 38Q45 48 26 48H-13ZM-65 -12H-44V48H-65Z",
    ink,
  );
  back();
  at(652, 486, 1 + 0.07 * pulse(49.28, 0.25));
  box(-240, -77, 480, 154, 77, q > 0.45 ? gold : ivory, black, 8);
  label(q > 0.45 ? "Subscribed" : "Subscribe", 0, 0, 64, black, 401);
  back();
  back();
  let z = e(49.73, 50.53);
  if (z > 0) {
    dot(527, 818, 1340 * z, merlot);
    for (let i = 0; i < 8; i++) {
      let u = 1.33 * i + 0.13 * sin(t * 1.9);
      oval(510, 842, 667 + 59 * i + 31 * sin(t + u), 707 + 71 * i + 26 * cos(t + u), null, cherry, 5);
    }
    alpha(e(50.04, 50.46));
    at(515, 846, 0.84 + 0.1 * e(50.21, 50.9));
    c.drawImage(logo, -449, -108, 899, 215);
    back();
    back();
    for (let i = 0; i < 4; i++) {
      let a = (i * PI) / 2 + 0.62;
      spark(525 + cos(a) * 410, 843 + sin(a) * 390, 1.35 * pulse(50.41 + i * 0.11, 0.67), gold);
    }
  }
}
const beats = [
  [0, raceIntro],
  [4.82, plan, 776, 1108, 0.78],
  [11.1, project, 452, 1145, 0.57],
  [15.06, garage, 523, 1072, 0.64],
  [21.56, rules, 651, 735, 0.62],
  [25.91, () => test(false), 498, 1200, 0.73],
  [30.18, face, 478, 278, 0.59],
  [33.4, collision, 516, 777, 0.68],
  [35.62, () => test(true), 472, 611, 0.59],
  [37.8, finish, 472, 722, 0.62],
  [46.69, end, 524, 480, 0.69],
];
function frame(time) {
  t = time;
  c.lineCap = "round";
  c.lineJoin = "round";
  let portrait = st.isPortrait;
  if (!portrait) {
    box(0, 0, 1920, 1080, 0, ink);
    at(960 - 540 * 0.5625, 0, 0.5625);
  }
  const i = beats.findLastIndex((x) => x[0] <= t);
  let [start, draw, x, y, duration] = beats[i];
  if (!i || t >= start + duration) draw();
  else {
    const k = e(start, start + duration),
      r = 2130 * k;
    beats[i - 1][1]();
    const contour = (extra, color) => {
      if (i === 2 || i === 7) {
        const edge = 2300 - k * 2800 - extra;
        c.beginPath();
        c.moveTo(-1500, edge + 180);
        c.bezierCurveTo(430, edge + 280, 519, edge - 201, 2800, edge - 42);
        c.lineTo(2800, 2950);
        c.lineTo(-1500, 2950);
        c.closePath();
        paint(color);
      } else if (i === 4 || i === 8) {
        const edge = 1580 - k * 2320 - extra;
        c.beginPath();
        c.moveTo(edge + 400, -1400);
        c.bezierCurveTo(edge + 318, 368, edge - 310, 1204, edge, 2950);
        c.lineTo(3500, 2950);
        c.lineTo(3500, -1400);
        c.closePath();
        paint(color);
      } else if (i === 6) {
        oval(520, 690, 1410 * k + extra, 1410 * k * k + extra, color);
      } else if (i === 3 || i === 9) {
        let w = 1000 * k + extra,
          h = 1520 * k + extra;
        box(x - w, y - h, 2 * w, 2 * h, 48, color);
      } else dot(x, y, r + extra, color);
    };
    contour(55 * sin(k * PI), peach);
    contour(26 * sin(k * PI), gold);
    save();
    contour(0, null);
    c.clip();
    draw();
    back();
  }
  if (!portrait) back();
}
st.start(frame);
