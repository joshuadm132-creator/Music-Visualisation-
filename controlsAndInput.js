//Constructor function to handle the onscreen menu, keyboard and mouse
//controls
function ControlsAndInput() {
	this.menu = new Menu();
	let slider = createSlider(-5, 20, 9);

	//playback button displayed in the top left of the screen
	this.playbackButton = new PlaybackButton();
	var window = {
		xSize: this.menu.getxSize(),
		ySize: this.menu.getySize(),
		Xpos: this.menu.getxPos(),
		Ypos: this.menu.getyPos()
	};
	this.menuDisplayed = true;

	//responds to keyboard presses
	//@param keycode the ascii code of the keypressed
	this.keyPressed = function (keycode) {
		console.log(keycode);
		if (keycode == 77) {
			this.menuDisplayed = !this.menuDisplayed;
		}

		if (keycode > 48 && keycode < 58) {
			var visNumber = keycode - 49;
			vis.selectVisual(vis.visuals[visNumber].name);
			this.menuDisplayed = false;
		}
		if (keycode == 32) {
			if (sound.isPlaying()) {
				sound.pause();
			} else {
				sound.loop();
			}
			this.playbackButton.playing = !this.playbackButton.playing;
			return true;
		}
		return false;
	};

	//make the window fullscreen or revert to windowed
	this.doubleClicked = function () {
		var fs = fullscreen();
		fullscreen(!fs);
	};
	// select and play visulisations using mouse clicks
	this.mouseClicked = function () {
		this.menu.updateSize();
		this.playbackButton.hitCheck();

		if (this.menu.CheckHit()) {
			this.menuDisplayed = true;
		}
		//allowing visualisations to be selected with the mouse
		if (this.menuDisplayed == true) {
			var yLoc = [];
			for (var i = 0; i < vis.visuals.length; i++) {
				yLoc.push(window.Ypos + 100 + i * 40);
				text(i + 1 + ":  " + vis.visuals[i].name, window.Xpos + 30, yLoc[i]);
				if (
					mouseY > yLoc[i] - 28 &&
					mouseY < yLoc[i] &&
					this.menuDisplayed &&
					mouseX < window.xSize * 0.55 + 20
				) {
					vis.selectVisual(vis.visuals[i].name);
					this.menuDisplayed = false;
				}
			}
			this.menu.fileHit();
		}
	};
	//draws the playback button and potentially the menu
	this.draw = function () {
		push();
		fill("white");
		stroke("black");
		strokeWeight(2);
		fill(255);

		this.menu.updateSize();
		//playback button
		this.playbackButton.draw();
		//only draw the menu if menu displayed is set to true.
		if (this.menuDisplayed) {
			this.menu.CreateMenu();
			//code for the slider position and size
			this.Sliders(window.Xpos + window.Xpos * 0.5, window.Ypos + window.ySize * 0.7)
			if (sound.isPlaying()) {
				sound.pause();
				this.playbackButton.playing = !this.playbackButton.playing;
			}
		} else {
			this.menu.Button();
			slider.hide();
		}

		pop();
	};
	//set slider position and size and display when menu is displayed
	this.Sliders = function (x,y) {
		slider.show();
		slider.position(x, y);
		slider.size(120);
		text("boid size slider",x+25,y-5)
		return slider.value();
		
	};
}
