//global for the controls and input
var controls = null;
//store visualisations in a container
var vis = null;
//variable for the p5 sound object
var sound = null;
//variable for p5 fast fourier transform
var fourier;

let fileInput;

function preload() {
	sound = loadSound("assets/nightfall-future-bass-music-228100.mp3");
}

function setup() {
	createCanvas(windowWidth, windowHeight);
	background(0);
	controls = new ControlsAndInput();
	fileInput = createFileInput(handleSound);
	fileInput.hide();
	//instantiate the fft object
	fourier = new p5.FFT();
	amp = new p5.Amplitude();
	//create a new visualisation container and add visualisations
	vis = new Visualisations();
	vis.add(new Space());
	vis.add(new Spectrum());
	vis.add(new WavePattern());
	vis.add(new Needles());
	vis.add(new BeatFlocking());
}

function draw() {
	background(0);
	//draw the selected visualisation
	vis.selectedVisual.draw();
	//draw the controls on top.
	controls.draw();
}

function mouseClicked() {
	if (controls) {
		controls.mouseClicked();
	}
}

function doubleClicked() {
	if (controls) {
		controls.doubleClicked();
	}
}

function keyPressed() {
	if (controls) {
		controls.keyPressed(keyCode);
	}
}
//when the window has been resized. Resize canvas to fit
//if the visualisation needs to be resized call its onResize method
function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
	if (vis.selectedVisual.hasOwnProperty("onResize")) {
		vis.selectedVisual.onResize();
	}
}
function handleSound(file) {
	if (file.type === "audio") {
		sound = loadSound(file.data, "", "", () => {
			fill("white");
			textSize(40);
			text("Loading", width / 2 - 50, height / 2);
			textSize(20);
		});
	}
}
