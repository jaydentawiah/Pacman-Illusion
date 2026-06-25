let resetButton;
let rotationSlider;
let angleSlider;
let distanceSlider;
let triangleButton;
let squareButton;
let rotationInput;
let angleInput;
let distanceInput;

let shapeMode = "triangle";

// Base layouts (centered around canvas center, used as direction references)
const TRIANGLE_BASE = [
  { x: 400, y: 250 },  // top
  { x: 250, y: 500 },  // bottom left
  { x: 550, y: 500 }   // bottom right
];

const SQUARE_BASE = [
  { x: 300, y: 300 },  // top left
  { x: 500, y: 300 },  // top right
  { x: 300, y: 500 },  // bottom left
  { x: 500, y: 500 }   // bottom right
];

// Facing rotation (degrees) for each pacman so the mouth points toward
// the center of the illusory shape, at each shape's DEFAULT rotation value.
// These get offset by (rotationSlider value - defaultRotation) in draw().
const TRIANGLE_FACING = [180, 60, -60];
const SQUARE_FACING = [-45, 45, -135, 135]; // TL, TR, BL, BR point inward toward center

// Each shape gets its own independent defaults
const DEFAULTS = {
  triangle: { rotation: 270, angle: 60, distance: 85 },
  square: { rotation: 90, angle: 90, distance: 90 }

};

let pacmen = [];

function setup() {
  pacmen = structuredClone(TRIANGLE_BASE);
  createCanvas(800, 800);

  let d0 = DEFAULTS.triangle;

  rotationSlider = createSlider(0, 360, 180);
  rotationSlider.position(20, 20);

  angleSlider = createSlider(20, 180, 60);
  angleSlider.position(20, 60);

  distanceSlider = createSlider(10, 300, 85);
  distanceSlider.position(20, 100);

  resetButton = createButton("Reset");
  resetButton.position(20, 220);
  resetButton.mousePressed(resetScene);

  rotationInput = createInput(String(d0.rotation));
  rotationInput.position(300, 20);
  rotationInput.input(() => {
    let val = Number(rotationInput.value());
    rotationSlider.value(val);
  });

  angleInput = createInput(String(d0.angle));
  angleInput.position(300, 60);
  angleInput.input(() => {
    let val = Number(angleInput.value());
    angleSlider.value(val);
  });

  distanceInput = createInput(String(d0.distance));
  distanceInput.position(300, 100);
  distanceInput.input(() => {
    let val = Number(distanceInput.value());
    distanceSlider.value(val);
  });

  rotationSlider.input(() => {
    rotationInput.value(rotationSlider.value());
  });

  angleSlider.input(() => {
    angleInput.value(angleSlider.value());
  });

  distanceSlider.input(() => {
    distanceInput.value(distanceSlider.value());
  });

  triangleButton = createButton("Triangle");
  triangleButton.position(20, 260);
  triangleButton.mousePressed(setTriangle);

  squareButton = createButton("Square");
  squareButton.position(100, 260);
  squareButton.mousePressed(setSquare);
}

function setTriangle() {
  shapeMode = "triangle";
  pacmen = structuredClone(TRIANGLE_BASE);
  applyDefaults("triangle");
}

function setSquare() {
  shapeMode = "square";
  pacmen = structuredClone(SQUARE_BASE);
  applyDefaults("square");
}

// Loads a shape's default rotation/angle/distance into the sliders + inputs
function applyDefaults(mode) {
  let d = DEFAULTS[mode];
  rotationSlider.value(d.rotation);
  angleSlider.value(d.angle);
  distanceSlider.value(d.distance);
  rotationInput.value(String(d.rotation));
  angleInput.value(String(d.angle));
  distanceInput.value(String(d.distance));
}

function draw() {
  background(255);

  let rot = rotationSlider.value();
  let angle = angleSlider.value();
  let d = distanceSlider.value();

  fill(0);
  text("Rotation", 170, 35);
  text("Wedge Angle", 170, 75);
  text("Distance", 170, 115);

  let cx = width / 2;
  let cy = height / 2;

  // pick base layout + facing angles based on current shape mode
  let base = shapeMode === "square" ? SQUARE_BASE : TRIANGLE_BASE;
  let facing = shapeMode === "square" ? SQUARE_FACING : TRIANGLE_FACING;
  let defaultRotation = DEFAULTS[shapeMode].rotation;

  // how much the rotation slider has moved from this shape's default
  let rotOffset = rot - defaultRotation;

  for (let i = 0; i < base.length; i++) {
    // direction from canvas center to this pacman's base position
    let dx = base[i].x - 400;
    let dy = base[i].y - 400;
    let len = Math.sqrt(dx * dx + dy * dy);
    let nx = dx / len;
    let ny = dy / len;

    // place pacman along that direction, scaled by the distance slider
    let px = cx + nx * d;
    let py = cy + ny * d;

    drawPacman(px, py, 50, angle, facing[i] + rotOffset);
  }
}

function drawPacman(x, y, r, wedgeAngle, rotationDeg) {
  push();
  translate(x, y);
  rotate(radians(rotationDeg));
  fill(50, 50, 255);
  arc(
    0,
    0,
    r * 2,
    r * 2,
    radians(wedgeAngle / 2),
    radians(360 - wedgeAngle / 2),
    PIE
  );
  pop();
}

function resetScene() {
  // resets only the currently active shape, to ITS own defaults
  applyDefaults(shapeMode);
  pacmen = structuredClone(shapeMode === "square" ? SQUARE_BASE : TRIANGLE_BASE);
}
