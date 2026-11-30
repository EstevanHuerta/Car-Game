// I liked the gravity affect that p5 has made but I found it a little bit too complicated and wanted a
// new spin on the game that I will be making. So now I will be making a simple car driving game where 
// objects will be coming at you and it is your job as the driver to dodge the objects thrown at you.
// As of right now I have not coded the score yet, multiple objects coming at you, and use sprites 
// not just simple squares that are red and white. With the right right research I believe this game
// will be fun to play. I know that I am missing some requirements but I will implement them
// in the progress check.


/////////////////////////////////////////
// Beginning of example code: https://github.com/quinton-ashley/p5play-template/tree/main
// let ball;
// let fallingBall;
// const inPlay = true;

// while (inPlay){
// 	function setup() {
// 		new Canvas(600, 600);
// 		world.gravity.y = 5

// 		ball = new Sprite();
// 		ball.diameter = 50;
// 		ball.y = 400

// 		fallingBall = new Sprite();
// 		fallingBall.diameter = 20
// 		fallingBall.y = 20
// 	}

// 	function draw() {
// 		background("Black");

// 		if (mouse.presses()) {
// 			ball.speed = 10;
// 			ball.moveTo(mouse);
// 		}
		
// 	}
// 	if (fallingBall.y >= 600){
// 		inPlay = false
// 		alert("This is working")
// 	}
// }
// End of example code: https://github.com/quinton-ashley/p5play-template/tree/main
///////////////////////////////////

//Constants and Variables
let carImgURL = "https://www.shutterstock.com/image-vector/pixel-art-illustration-f1-car-600nw-2384436549.jpg";

let obstacleImgURLs = [  //Arrays
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSACE-T0B7COMZbDywSjxf60DA7hhkUUTGjCQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRpxkl_VKPoSdKYYGxrfOxOFH8_OWve4oI9A&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3aTVcmhPNNz_YuP2kuPaQZw84KwtS5wJ5mg&s"
];

let carImg; //Variable for car image
let obstacleImgs = []; //Arrays
let currentObstacleIndex = 0; //To cycle through obstacle images

const CAR_WIDTH = 40;  //Constants
const CAR_HEIGHT = 60;

let car;  //Object variable
let obstacles = []; //Arrays
let score = 0;

let roadLines = []; //Arrays for moving white lines
let lineSpacing = 40;
let lineSpeed = 5;



//Defining Functions
function preload() {
  // Load the car image
  carImg = loadImage(carImgURL);
  
  // Iteration, Accessing individual elements, and Pushing elements
  for (let url of obstacleImgURLs) {
    obstacleImgs.push(loadImage(url));
  }
}

function setup() {
  createCanvas(400, 600);
  car = new Car(width / 2, height - 80); //Constructor

  // Iteration, Using parameters, and Pushing elements
  for (let i = 0; i < 6; i++) {
    addNewObstacle(-i * 150);  //Function call with parameter
  }

  // Initialize road lines
  for (let y = 0; y < height; y += lineSpacing) {
    roadLines.push(y); //Pushing elements
  }
}

function draw() {
  background(60, 60, 60); 
  drawRoadLines();

  car.display();  //Method call
  car.move();     //Method call

  //Iteration and Accessing individual elements
  for (let i = obstacles.length - 1; i >= 0; i--) {
    obstacles[i].move();    // Method call
    obstacles[i].display(); // Method call

    //Conditional logic
    if (obstacles[i].checkCollision(car)) { // Method with parameters and return value
      noLoop(); // Stop the game
      textSize(32);
      fill(255, 0, 0);
      textAlign(CENTER, CENTER);
      text("Game Over", width / 2, height / 2);
    }

    //Conditional logic with Popping and pushing elements
    if (obstacles[i].y > height) {
      score++;
      obstacles.splice(i, 1); // Popping element
      addNewObstacle(-random(100, 200)); // Function call
    }
  }

  //Draws score
  fill(255);
  textSize(16);
  textAlign(LEFT, TOP);
  text("Score: " + score, 10, 10);
}


//Defining Functions and Iteration
function drawRoadLines() {
  stroke(255);
  strokeWeight(2);

  for (let i = 0; i < roadLines.length; i++) {  //Iteration
    let y = roadLines[i];  //Accessing elements
    line(width / 2, y, width / 2, y + 20);
    roadLines[i] += lineSpeed;

    //Conditional logic
    if (roadLines[i] > height) {
      roadLines[i] = 0;
    }
  }
}

// Defining Functions and Using parameters 
function addNewObstacle(y) {
  const x = random(30, width - 80); //Random x position
  const img = obstacleImgs[currentObstacleIndex]; //Accessing element
  obstacles.push(new Obstacle(x, y, img)); //Pushing element

  //Cycle through obstacle images (Conditional logic and Arithmetic)
  currentObstacleIndex = (currentObstacleIndex + 1) % obstacleImgs.length;
}

//Classes and Objects: Car
class Car {
  //Constructor and Properties
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = CAR_WIDTH;
    this.height = CAR_HEIGHT;
  }

  //Methods
  move() {
    //Conditional logic
    if (keyIsDown(65)) this.x -= 5; // 'A' key
    if (keyIsDown(68)) this.x += 5; // 'D' key

    //Prevent car from leaving the canvas
    this.x = constrain(this.x, 0, width - this.width);
  }

  display() {
    image(carImg, this.x, this.y, this.width, this.height);
  }
}

//Classes and Objects: Obstacle
class Obstacle {
  //Constructor and Properties
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.size = 60;
    this.img = img;
  }

  //Methods
  move() {
    this.y += 5;
  }

  display() {
    image(this.img, this.x, this.y, this.size, this.size);
  }

  //Using parameters, Returning a value, and Conditional logic
  checkCollision(car) {
    return (
      this.y + this.size > car.y &&
      this.y < car.y + car.height &&
      this.x + this.size > car.x &&
      this.x < car.x + car.width
    );
  }
}
