function Menu() {
    this.x = (width * 0.90)-50;
    this.y = height * 0.03;
    this.xSize = 120;
    this.ySize = 40;
    var window = {
        xSize: width * 0.7,
        ySize: height * 0.85,
        Xpos: width * 0.15,
        Ypos: 60
    };
    this.getxSize = function () {
        return window.xSize;
    };
    this.getySize = function () {
        return window.ySize;
    };
    this.getxPos = function () {
        return window.Xpos;
    };
    this.getyPos = function () {
        return window.Ypos;
    };

    this.CreateMenu = function () {
        //draw out menu items for each visualisation
        stroke("black");
        strokeWeight(2);
        fill(110);
        //outer window
        rect(window.Xpos, window.Ypos, window.xSize, window.ySize, 40);
       //select visual window
        rect(
            window.Xpos + window.Xpos * 0.15,
            window.Ypos + window.Ypos * 0.15,
            window.xSize * 0.45,
            window.ySize - window.ySize * 0.4,
            25
        );

        fill(255);
        textSize(map(window.xSize * 0.06, 0, 70, 10, 37));

        text("Select visualisation:", window.Xpos + 30, window.Ypos + 50);
        var yLoc = [];
        for (var i = 0; i < vis.visuals.length; i++) {
            yLoc.push(window.Ypos + 100 + i * 40);
            textSize(map(window.xSize * 0.06, 0, 70, 10, 37) - 4);
            text(i + 1 + ":  " + vis.visuals[i].name, window.Xpos + 30, yLoc[i]);
            if (mouseY > yLoc[i] - 28 && mouseY < yLoc[i] && mouseX < window.xSize * 0.55 + 20) {
                fill("Green");
                strokeWeight(1);
                text(i + 1 + ":  " + vis.visuals[i].name, window.Xpos + 30, yLoc[i]);
            }
            fill(255);
            stroke(0);
            strokeWeight(2);
        }
        text(
            "press 'm' to open menu \n or close menu.",
            window.Xpos + window.xSize * 0.55,
            window.ySize - window.ySize * 0.35 + 5
        );
        this.FileInput();
    };
    this.VisSelection = function () {
        var yLoc = [];
        for (var i = 0; i < vis.visuals.length; i++) {
            yLoc.push(window.Ypos + 100 + i * 40);
            text(i + 1 + ":  " + vis.visuals[i].name, window.Xpos + 30, yLoc[i]);
            if (mouseY > yLoc[i] - 28 && mouseY < yLoc[i] && this.menuDisplayed && mouseX < window.xSize * 0.55 + 20) {
                vis.selectVisual(vis.visuals[i].name);
                return false;
            }
        }
        return true;
    };

    this.FileInput = function () {
        if (
            mouseX > window.Xpos + window.xSize * 0.55 &&
            mouseX < window.Xpos + window.xSize * 0.55 + window.xSize * 0.35 &&
            mouseY > window.Ypos + window.Ypos * 0.55 &&
            mouseY < window.Ypos + window.Ypos * 0.55 + window.ySize - window.ySize * 0.9
        ) {
            fill(20, 200, 20);
        } else {
            fill(255, 50, 50);
        }

        rect(
            window.Xpos + window.xSize * 0.55,
            window.Ypos + window.Ypos * 0.55,
            window.xSize * 0.35,
            window.ySize - window.ySize * 0.9,
            5
        );
        fill(255);
        text("Click to select MP3", window.Xpos + window.xSize * 0.55, window.Ypos + window.Ypos * 0.5);
        text('files may take a few \n seconds to load if large', window.Xpos + window.xSize * 0.52, window.Ypos + window.Ypos * 1.9);
    };

    this.fileHit = function () {
        if (
            mouseX > window.Xpos + window.xSize * 0.55 &&
            mouseX < window.Xpos + window.xSize * 0.55 + window.xSize * 0.35 &&
            mouseY > window.Ypos + window.Ypos * 0.55 &&
            mouseY < window.Ypos + window.Ypos * 0.55 + window.ySize - window.ySize * 0.9
        ) {
            console.log("clicked");
            fileInput.show();
            fileInput.elt.click();
            fileInput.hide();
        }
    };

    this.updateSize = function () {
        window.xSize = width * 0.8;
        window.ySize = height * 0.8;
        this.x = width * 0.85;
        this.y = height * 0.02;
    };
    //menu box in top corner to open menue when clicked 
    this.Button = function () {
        textSize(30);
        fill("grey");
        rect(this.x, this.y, this.xSize, this.ySize, 20);
        stroke(
            map(fourier.getEnergy("lowMid"), 0, 255, 0, 255),
            map(fourier.getEnergy("treble"), 0, 100, 90, 255),
            map(fourier.getEnergy("highMid"), 0, 255, 0, 255),
            map(fourier.getEnergy("bass"), -1, 255, 0, 155)
        );
        fill(0);
        text("Menu", this.x + 25, this.y + 25);
    };
    //check if menue box was hit
    this.CheckHit = function () {
        if (mouseX > this.x && mouseX < this.x + this.xSize && mouseY > this.y && mouseY < this.y + this.ySize) {
            console.log("hit");
            return true;
        }
        return false;
    };
}
