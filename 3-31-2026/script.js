const img = document.createElement("img");
const textDiv = document.createElement("div");
const text1 = document.createElement("p");
const text2 = document.createElement("p");
const buttonDiv = document.createElement("div");
let music = new Audio();

document.body.appendChild(img);
document.body.appendChild(textDiv);
textDiv.appendChild(text1);
textDiv.appendChild(text2);
document.body.appendChild(buttonDiv);

class Scene {
    constructor(imagePath, text001, text002) {
        this.imagePath = imagePath;
        this.text001 = text001;
        this.text002 = text002;
        this.children = [];
    }

    setChildren(children) {
        this.children = children;
    }

    renderScene() {
        img.src = this.imagePath;
        text1.innerHTML = this.text001;
        text2.innerHTML = this.text002;
        buttonDiv.innerHTML = "";

        for(let i = 0; i < this.children.length; i++){
            let newButton = document.createElement("button");
            newButton.innerHTML = "Option " + (i+1);
            newButton.addEventListener("click", () => this.children[i].renderScene());
            newButton.addEventListener("click", this.exitScene());
            buttonDiv.appendChild(newButton);
        }
    }

    exitScene() {
        
    }
}

class MusicScene extends Scene {
    constructor(imagePath, text001, text002, audioPath) {
        super(imagePath, text001, text002);
        this.audioPath = audioPath;
    }

    renderScene() {
        super.renderScene();
        music.src = "Dreamy_20Flashback.mp3";
        music.play();
    }

    exitScene() {
        super.exitScene();
        music.pause;
    }

}

let introScene = new Scene("images.jpg", "Would you?", "For Demacia?");

let sceneA = new Scene("GarenChad.jpg", "Glory to Damacia!!!!", "As Grok Intended!!!");

let sceneB = new Scene("GarenPentakill.jpg", "PENTAKILL!!!!!!!!", "PEEEEEENTAAAAAAAKILLLLLLLL!!!!!!!!!!!!");

introScene.setChildren([sceneA]);
sceneA.setChildren([introScene, sceneB]);
sceneB.setChildren([introScene, sceneA]);

introScene.renderScene();

