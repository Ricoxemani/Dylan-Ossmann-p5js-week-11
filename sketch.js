let noiseLevel = 10;
let noiseScale = 0.075;
let noiseSpeed = 0.01;
let noiseX = 1;
let noiseY = 1;
let cubeSize = 50;
let cubeMargin = 30;
let angle = 0;
function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  angleMode(RADIANS);

}

function draw() {
  //randomly changes z axis aangle
  angle += 0.01;
  //moves noise based on direction of z angle
  noiseX += noiseSpeed*cos(angle);
  noiseY += noiseSpeed*sin(angle);

  //background
  push();
  resetMatrix();
  noStroke();
  fill(0, 0, 0, 50);
  translate(0, 0, -2400);
  scale(4);
  rect(-width/2, -height/2, width, height);
  pop();

  //rotate on y axis
  translate(0, 0, -1000);
  rotateY(angle);
  //cube grid
  for (let i = 0; i < width / (cubeSize + cubeMargin); i++) {
    for (let j = 0; j < width / (cubeSize + cubeMargin); j++) {
      let x = i * (cubeSize + cubeMargin) - width / 2 + cubeSize / 2 + cubeMargin;
      let y = j * (cubeSize + cubeMargin) - width / 2 + cubeSize / 2 + cubeMargin;
      drawCube(x, y, i, j);
    }
  }

}
  

//draw cube
function drawCube(x, y, i, j) {
     push();

     translate(x, 400, y);
     //scales based on noise
     if((noise(i * noiseScale + noiseX+100, j * noiseScale + noiseY) * noiseLevel) > 4){
      scale(1, (noise(i * noiseScale + noiseX, j * noiseScale + noiseY) * noiseLevel)*2, 1);
     }
     else{
      scale(1, 0.1, 1);
     }
     
     
     fill(0)
     strokeWeight(2);
     stroke(255);

     
     box(cubeSize);
     pop();
}