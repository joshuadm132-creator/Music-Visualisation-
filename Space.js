function Space() {
  // Initializes the Space object with properties and methods for visual effects.
  this.name = "Space";
  let RotateAngle = 0;
  let Circlex = width / 2;
  let Circley = height / 2;
  let radius = 210;
  let pointNum = 10;
  let points = [null];
  let angle = 12;

  this.createCentralEllipses = function () {
    // Initializes arrays for the radii of central ellipses and sets up the initial expansion values.
    this.Radx = [];
    this.Rady = 75;
    this.expand = 0;
    for (let i = 0; i < 11; i++) {
      append(this.Radx, i * 8);
    }
  };

  this.drawEllpses = function () {
    // Draws the central ellipses, dynamically changing their size and color based on sound analysis.
    for (let i = 0; i < 12; i++) {
      if (sound.isPlaying()) {
        strokeWeight(map(i, 0, 11, 0.5, 2));
        stroke(
          map(fourier.getEnergy("bass"), 0, 4012 * (1 / i), 0, 255),
          map(fourier.getEnergy("lowMid"), 0, 4016 * (1 / i), 0, 255),
          map(fourier.getEnergy("treble"), 0, 4000 * (1 / i), 0, 255)
        );
        ellipse(
          Circlex - width / 2,
          Circley - height / 2,
          this.Radx[i] * 0.8 * this.expand,
          radius * 0.8 - this.Radx[i] * 0.8
        );
        this.Radx[i] += this.expand;
      }

      this.expand = map(amp.getLevel(), 0, 1, -0.8, 6);

      if (this.Radx[i] >= radius * 0.9 || this.Radx[i] <= -radius / 2) {
        this.Radx[i] = 0.00001;
      }
    }
  };

  this.createCentralEllipses();

  this.draw = function () {
    // Main draw function that manages the overall visual effects, including ellipses, curves, and stars.
    pointNum = 36;
    noFill();
    stroke(200);
    push();
    translate(width / 2, height / 2);
    rotate(frameCount * 0.003);
    Circlex = width / 2;
    Circley = height / 2;
    this.drawEllpses();
    pop();
    beginShape();

    for (let i = 1; i < pointNum; i++) {
      let x1 = Circlex + radius * cos(angle);
      let y1 = Circley - radius * sin(angle);

      append(points, [x1, y1]);
    }
    fourier.analyze();
    noFill();

    for (let i = 1; i < pointNum; i++) {
      fill(15);
      stroke(255, 255, 255, 150);

      strokeWeight(4);

      ellipse(Circlex, Circley, map(fourier.getEnergy("lowMid"), 1, 1024, 0, radius));
      noFill();

      stroke(
        map(fourier.getEnergy("highMid"), 0, 255 * (1 / i), 0, 255 + i * i),
        map(fourier.getEnergy("treble"), 0, 190, 30, 255),
        map(fourier.getEnergy("bass"), 0, 255, 0, 255),
        map(fourier.getEnergy("lowMid"), -1, 255, 0, 155)
      );
      strokeWeight(1);
      curveVertex(points[i][0], points[i][1]);
      ellipse(points[i][0], points[i][1], 1);
      points[i][0] = x1 = Circlex + radius * cos(RotateAngle * angle * i);
      points[i][1] = Circley - radius * sin(RotateAngle * angle * i);
    }
    endShape();

    RotateAngle = map(fourier.getEnergy("bass"), 0, 1024, 0.001, PI);
    this.drawStars();
  };
 //two d array for x and y coordinares 
  let coordinates = [[], []];
  for (let i = 0; i < 500; i++) {
    append(coordinates[0], random(width));
    append(coordinates[1], random(height));
  }

  this.drawStars = function () {
    // Draws randomly placed stars, with their size and color changing based on sound analysis.
    for (let i = 0; i < 500; i++) {
      strokeWeight(map(fourier.getEnergy("highMid"), 0, 100, 0, 2));
      stroke(
        map(fourier.getEnergy("lowMid"), 0, 255, 0, 255),
        map(fourier.getEnergy("treble"), 0, 100, 90, 255),
        map(fourier.getEnergy("highMid"), 0, 255, 0, 255),
        map(fourier.getEnergy("bass"), -1, 255, 0, 155)
      );
      fill(255);
      ellipse(coordinates[0][i], coordinates[1][i], random(2), random(2));
    }
  };
}