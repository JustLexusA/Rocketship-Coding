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
}


// This function draws the flame of the rocket when the rocket is accelerating upwards and plays the sound effect.
function RocketFlame() {
	if (speedY < 0) {
		FireOut = true
	} else if (speedY >= 0) {
		FireOut = false
	}

	if (FireOut === true) {
		// Draws the flame of the rocket when accelerating upwards.
		push()
		translate(rocketPos.x, rocketPos.y)
		imageMode(CENTER)
		rotate(Angle - 180)
		image(RocketFire, 0, -rocketSize * 2, fireSize / 2, fireSize)
		pop()	

		// Plays the sound effect of the rocket when accelerating upwards.
		RocketGo.setVolume(0.1)
		if (RocketGo.isPlaying() === false) {
			RocketGo.play()
		} 
	} 
		else {
			// stop the sound when thrust is not active
			if (typeof RocketGo !== 'undefined' && RocketGo.isPlaying()) {
				RocketGo.stop()
			}
		}
}

