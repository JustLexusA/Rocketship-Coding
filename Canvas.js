// Position of the rocket
let rocketPos;
let rocketx;
let rockety;

// Rotation of the rocket
let Angle = 0
let rotationamount = 5

// Size of the rocket
let rocketSize = 50;
let maxSize = 100
let minSize = 25

// Velocity of the rocket
let speedY = 0
let maxspeedY = -10
let minspeedY = 0

// Magnitude of acceleration of the rocket
let Acceleration = 0.25
let Accelerate = true
let Decelerate = true

// Size of fire coming out of rocket
let fireSize = rocketSize*2
let FireOut = false

function preload(){
	soundFormats('mp3','ogg');
	OuterSpace = loadImage('SpaceForRocket.jpg');
	RocketFire = loadImage('RocketFlame.png');
	RocketGo = loadSound('RocketThrustSound.mp3')
}

function setup() {
	createCanvas(windowWidth, windowHeight);
	angleMode(DEGREES)
	frameRate(60)
	

	// Rocket's X and Y position
	rocketPos = createVector(windowWidth / 2, windowHeight / 2)
	// Rocket's position as variables
	rocketx = rocketPos.x
	rockety = rocketPos.y
	// Rocket's new position

}