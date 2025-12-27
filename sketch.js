let video;

let hp1, hp2;
let selectedModel = 1;

let objects = [];
let time = 0;

// AUDIO
let tapSound;

function preload() {
  hp1 = loadModel('headphones.obj', true);
  hp2 = loadModel('Headphones_01.obj', true);

  tapSound = loadSound('tap.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  // KAMERA BELAKANG
  video = createCapture({
    video: { facingMode: "environment" }
  });
  video.size(windowWidth, windowHeight);
  video.hide();

  let ui = select('#ui');

  // BUTTON PILIH MODEL
  createButton("🎧 Headphone A")
    .parent(ui)
    .mousePressed(() => selectedModel = 1);

  createButton("🎧 Headphone B")
    .parent(ui)
    .mousePressed(() => selectedModel = 2);

  // BUTTON CLEAR
  createButton("🧹 Clear")
    .parent(ui)
    .mousePressed(() => objects = []);
}

function draw() {
  background(0);

  // === KAMERA (ANTI ZOOM, PROPORSIONAL) ===
  push();
  resetMatrix();

  let vw = video.width;
  let vh = video.height;
  let cw = width;
  let ch = height;

  let scaleFactor = min(cw / vw, ch / vh);
  let w = vw * scaleFactor;
  let h = vh * scaleFactor;

  translate(-w / 2, -h / 2);
  image(video, 0, 0, w, h);

  pop();

  time += 0.05;

  // === LIGHTING (VISUAL POLISH) ===
  ambientLight(100);
  directionalLight(255, 255, 255, 0, 0, -1);
  pointLight(255, 255, 255, 0, -200, 300);

  for (let i = 0; i < objects.length; i++) {
    let o = objects[i];

    let floatY = sin(time + i) * 8;
    let rotY = time + i;

    push();
    translate(o.x, o.y + floatY, o.z);

    rotateX(PI);
    rotateY(rotY);
    scale(0.6);

    // MATERIAL MENGKILAP
    shininess(100);

    if (o.type === 1) {
      specularMaterial(80, 160, 255); // biru
      model(hp1);
    } else {
      specularMaterial(255, 100, 100); // merah
      model(hp2);
    }

    pop();
  }
}

// TAP → TAMBAH OBJEK + SFX
function mousePressed() {
  objects.push({
    type: selectedModel,
    x: mouseX - width / 2,
    y: mouseY - height / 2,
    z: 0
  });

  if (tapSound.isLoaded()) {
    tapSound.play();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  video.size(windowWidth, windowHeight);
}
