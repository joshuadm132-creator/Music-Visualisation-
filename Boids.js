function Boid() {
    this.boidValue = {
        Xpos: random(0, width),
        Ypos: random(0, height),
        // Add some randomness to the velocity
        xAcceleration: random(-0.1, 0.1),
        yAcceleration: random(-0.1, 0.1),

        xVelocity: 0,
        yVelocity: 0
    };

    this.drawBoids = function (Size) {
        fourier.analyze();
        fourier.smooth();
        fill(
            map(this.boidValue.Xpos, 0, width, 100, 255),
            map(this.boidValue.Xpos, 0, width, fourier.getEnergy("treble"), 0),
            map(this.boidValue.Ypos, 0, width, 0, 255)
        );
        strokeWeight(0.5);
        stroke(255);
        ellipse(this.boidValue.Xpos, this.boidValue.Ypos, Size);

        this.move();
        this.reset();
    };
    
    this.move = function () {
        if (sound.isPlaying()) {
            this.boidValue.xVelocity = constrain(
                this.boidValue.xVelocity,
                map(amp.getLevel(), 0, 0.2, -0.1, -4),
                map(amp.getLevel(), 0, 0.2, 0.1, 4)
            );
            this.boidValue.yVelocity = constrain(
                this.boidValue.yVelocity,
                map(amp.getLevel(), 0, 0.2, -0.1, -4),
                map(amp.getLevel(), 0, 0.2, 0.1, 4)
            );
        }
        //update boid position and velocity
        this.boidValue.Xpos += this.boidValue.xVelocity;
        this.boidValue.Ypos += this.boidValue.yVelocity;
        this.boidValue.xVelocity += this.boidValue.xAcceleration;
        this.boidValue.yVelocity += this.boidValue.yAcceleration;

        //Decelaration to stop the boids when music stops and slow them down
        this.boidValue.xVelocity = this.deccelaration(this.boidValue.xVelocity);
        this.boidValue.yVelocity = this.deccelaration(this.boidValue.yVelocity);
        this.boidValue.xAcceleration = this.deccelaration(this.boidValue.xAcceleration);
        this.boidValue.yAcceleration = this.deccelaration(this.boidValue.yAcceleration);

        //keep a low speed when music paused
        this.boidValue.xVelocity = constrain(this.boidValue.xVelocity, -5, 5);
        this.boidValue.yVelocity = constrain(this.boidValue.yVelocity, -5, 5);
        
        if(this.boidValue.yVelocity == 0 && this.boidValue.xVelocity &&this.boidValue.xAcceleration && this.boidValue.yAcceleration){
            
             this.boidValue.Xpos = random(width)
        
        }
    };
   // when boids fly off screen they reset
    this.reset = function () {
        if (this.boidValue.Xpos > width) {
            this.boidValue.Xpos = 0;
        } else if (this.boidValue.Xpos < 0) {
            this.boidValue.Xpos = width;
        }

        if (this.boidValue.Ypos > height) {
            this.boidValue.Ypos = 0;
        } else if (this.boidValue.Ypos < 0) {
            this.boidValue.Ypos = height;
        }
    };
     //make the boids move in the same direction 
    this.alignment = function (boids) {
        let perceptionRadius = 45;
        let totalX = 0;
        let totalY = 0;
        let count = 0;

        for (let other of boids) {
            let distance = dist(this.boidValue.Xpos, this.boidValue.Ypos, other.boidValue.Xpos, other.boidValue.Ypos);
            //We alter velocity to allow the Sound playing to alter the accelaration
            if (distance > 0 && distance < perceptionRadius && other != this) {
                totalX += other.boidValue.xVelocity;
                totalY += other.boidValue.yVelocity;
                count++;
            }
        }

        if (count > 0) {
            let averageX = (1.5 * totalX) / count;
            let averageY = (1.5 * totalY) / count;

            this.boidValue.xVelocity +=
                (averageX - this.boidValue.xVelocity) * map(fourier.getEnergy("treble"), 0, 255, 0, random(0, 0.01));
            this.boidValue.yVelocity +=
                (averageY - this.boidValue.yVelocity) * map(fourier.getEnergy("highMid"), 0, 255, 0, random(0, 0.01));
        }
    };
    //make the boids move towards the center of there respective masses 
    this.Cohesion = function (boids) {
        let perceptionRadius = 60;
        let totalX = 0;
        let totalY = 0;
        let count = 0;

        for (let other of boids) {
            let distance = dist(this.boidValue.Xpos, this.boidValue.Ypos, other.boidValue.Xpos, other.boidValue.Ypos);
            // alter velocity to allow the Sound playing to alter the accelaration
            if (distance > 0 && distance < perceptionRadius && other != this) {
                totalX += other.boidValue.Xpos;
                totalY += other.boidValue.Ypos;
                count++;
            }
        }

        if (count > 0) {
            let averageX = totalX / count;
            let averageY = totalY / count;
            //the level of Cohesion is based on the highmid of the audio playing
            this.boidValue.xVelocity +=
                (averageX - this.boidValue.Xpos) * map(fourier.getEnergy("highMid"), 0, 190, 0.0002, 1.5);
            this.boidValue.yVelocity +=
                (averageY - this.boidValue.Ypos) * map(fourier.getEnergy("highMid"), 0, 190, 0.0002, 1.5);
        }
    };
    //the way boids avoid each other
    this.separation = function (boids) {
        let perceptionRadius = 30;
        let totalX = 0;
        let totalY = 0;
        let count = 0;

        for (let other of boids) {
            let distance = dist(this.boidValue.Xpos, this.boidValue.Ypos, other.boidValue.Xpos, other.boidValue.Ypos);

            if (distance > 0 && distance < perceptionRadius && other != this) {
                let diffX = this.boidValue.Xpos - other.boidValue.Xpos;
                let diffY = this.boidValue.Ypos - other.boidValue.Ypos;

                totalX += diffX;
                totalY += diffY;
                count++;
            }
        }

        if (count > 0) {
            let averageX = totalX / count;
            let averageY = totalY / count;
            //the level of separation is based on the bass of the audio playing
            //big bass boosts make the sound spread out
            this.boidValue.xVelocity += averageX * map(fourier.getEnergy("bass"), 0, 245, 0.0001, 2.25);
            this.boidValue.yVelocity += averageY * map(fourier.getEnergy("bass"), 0, 245, 0.0001, 2.25);
        }
    };

    //to slow down the boids to a stop when the music stops 
    this.deccelaration = function (Speed) {
        if (Speed > 0 && Speed < 1) {
            Speed -= 0.001;
        } else if (Speed < 0 && Speed > -1) {
            Speed += 0.001;
        } else if (Speed > 1) {
            Speed -= 0.005;
        } else if (Speed < -1) {
            Speed += 0.005;
        }
        return Speed;
    };
}
