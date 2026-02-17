function Thrust() {
	// Vertical movement of the rocket
	ForwardThrust = createVector(0, speedY).rotate(Angle)
	rocketPos.add(ForwardThrust)

}

function Accel() {
	// Checks for velocity to whether let the rocket continue accelerating/decelerating or not.
	if (speedY <= maxspeedY) {
		Accelerate = false
	} else if (speedY >= maxspeedY) {
		Accelerate = true
	}
	if (speedY >= minspeedY) {
		Decelerate = false
	} else if (speedY < minspeedY) {
		Decelerate = true
	}

	// Pressing 'W' will cause the rocket to accelerate.
	if (Accelerate === true) {
		if (keyIsDown(87)) {
			speedY -= Acceleration
		}
	}
	// Pressing 'S' will cause the rocket to deccelerate.
	if (Decelerate === true) {
		if (keyIsDown(83)) {
			speedY += Acceleration
		}
	}
	print(FireOut)
}

function RocketFlame() {
	if (speedY < 0) {
		FireOut = true
	} else if (speedY >= 0) {
		FireOut = false
	}

	if (FireOut === true) {
		push()
		translate(rocketPos.x, rocketPos.y)
		imageMode(CENTER)
		rotate(Angle - 180)
		image(RocketFire, 0, -rocketSize * 2, fireSize / 2, fireSize)
		pop()
		RocketGo.setVolume(0.1, 0.1, 0)
		// RocketGo.play()
	} else if (FireOut === false){
		RocketGo.stop()
	}
}

