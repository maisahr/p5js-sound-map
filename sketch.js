let cX = 100;
let cY = 100;

let cCX;
let cCY; 

let coordValues = []
let values = [];

let img;

function setup() {
  createCanvas(900, 700);
  
  cCX = int(width/cX);
  cCY = int(height/cY);

  img = loadImage('assets/Ensenada1.jpg');
  
  imageMode(CENTER)
  
  background(255);
}

function draw() {
  frameRate(5)
  
  if(coordValues.length === 0) {
    for(let i = 50; i < width; i += 100) {
      for(let j = 50; j < height; j += 100) {
        coordValues.push([i, j])
      }
    }
  }
  
  addImage()
  
  noLoop()
}

function addImage() {
  let randomIndex = int(random(0, coordValues.length - 1))
  values = coordValues[randomIndex];
  
  if(get(values[0], values[1]).toString() === "255,255,255,255") {
    image(img, values[0], values[1], 100, 100);
    
    coordValues.splice(randomIndex, 1)
  } else {
    addImage()
  }
}