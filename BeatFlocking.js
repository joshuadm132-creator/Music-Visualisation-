//Create a new visualisation based on elipses

function BeatFlocking() {
    this.name = "BeatFlocking";
    fourier.analyze();
    let Flock = [];

    let FlockSize = 80;
    for (let i = 0; i < FlockSize; i++) {
        append(Flock, new Boid());
        
    }

    this.draw = function () {
        for (let i = 0; i < FlockSize; i++) {
            Flock[i].alignment(Flock);
            Flock[i].Cohesion(Flock);
            Flock[i].separation(Flock);
            Flock[i].drawBoids(map(fourier.getEnergy("treble"), 0, 225, controls.Sliders(), controls.Sliders() + 30));
        }
    };
}
