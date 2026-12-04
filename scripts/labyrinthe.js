const params = new URLSearchParams(window.location.search);
const origine = params.get("origine");
const canvas = document.getElementById("labyrinthe");
let dessin = canvas.getContext("2d");

const srcMurs = "../assets/murs.jpg";
const srcSol = "../assets/sol.jpeg";
const srcPerso = "../assets/personnage.jpeg"
const srcEvenement = "../assets/pupitre.png"

let height = window.innerHeight-15;
let width = window.innerWidth-15;
let nbTiles = 8;
let afficherMap = true;
canvas.style.backgroundColor = "gray";

class Personnage{
    constructor(posX, posY, src){
        this.posX = posX;
        this.posY = posY;
        this.src = src;
        this.image = NouvelleImage(src);
    }

    afficher(dessin, scale){
        if (afficherMap){
            PlacerImage(this.image, this.posX*scale, this.posY*scale, scale, dessin)
        }else{
            PlacerImage(this.image, Math.trunc(nbTiles/2)*scale, Math.trunc(nbTiles/2)*scale, scale, dessin)
        }
    }

    haut(labyrinthe){
        if (this.posY-1 >= 0 && labyrinthe.plan[this.posY-1][this.posX] != 1){
            this.posY--
            if (!afficherMap){
                labyrinthe.y--
            }
        }
    }
    bas(labyrinthe){
        if (this.posY+1 < labyrinthe.plan.length && labyrinthe.plan[this.posY+1][this.posX] != 1){
            this.posY++
            if (!afficherMap){
                labyrinthe.y++
            }
        }
    }
    gauche(labyrinthe){
        if (this.posX-1 >= 0 && labyrinthe.plan[this.posY][this.posX-1] != 1){
            this.posX--
            if (!afficherMap){
                labyrinthe.x--
            }
        }
    }
    droit(labyrinthe){
        if (this.posX+1 < labyrinthe.plan[0].length && labyrinthe.plan[this.posY][this.posX+1] != 1){
            this.posX++
            if (!afficherMap){
                labyrinthe.x++
            }
        }
    }

    interaction(){
        console.log(String(this.posX)+","+String(this.posY))
        if (String(this.posX)+","+String(this.posY) in points){
            window.location.href = points[String(this.posX)+","+String(this.posY)]
        }
    }
}

class Labyrinthe{
    constructor(height, width, plan){
        this.plan = plan
        this.height = height;
        this.width = width;
        this.nbTiles = plan.length
        this.planImages = creerImages(this.plan);
        this.x = 0
        this.y = 0
    }
}

let plan =    [[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1],
               [1,0,0,0,1,1,1,1,1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1,1,1,0,1,1,1],
               [1,0,1,0,1,0,0,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,0,0,1,0,1,1,1,1,0,0,0,0,0,0,1],
               [1,0,1,1,1,0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,0,1,0,1,0,1,1,1,0,0,0,0,0,0,1,1,0,1,0,1],
               [1,0,1,0,0,0,1,0,0,0,1,1,1,0,1,0,1,0,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,1,1,1,0,1,0,0,1,0,1],
               [1,0,0,0,1,1,1,1,0,0,1,1,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,0,0,0,0,1,0,0,0,0,1],
               [1,0,1,1,1,1,0,1,0,0,0,0,0,0,1,0,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,0,1,0,1,1,1,1,0,1,0,1],
               [1,0,1,0,0,0,0,0,0,1,0,1,1,1,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,1],
               [1,0,1,1,0,1,0,0,0,1,0,1,0,0,1,0,1,0,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0,1,1,1,0,1,0,1,0,0,1],
               [1,0,0,1,0,1,1,0,1,1,1,1,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,0,1,1,1,0,0,0,1,1,1,0,0,1],
               [1,1,0,0,0,1,0,0,1,0,0,0,1,0,1,0,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1],
               [1,1,1,1,0,1,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,1,1,0,1,0,0,0,1,1,1,0,1,1,1,0,0,1],
               [1,0,0,0,0,0,1,0,1,1,1,1,1,0,2,0,1,0,1,1,1,1,0,1,0,1,0,1,0,1,1,0,1,1,0,1,1,0,1,0,1,0,0,0,0,1],
               [1,0,1,1,1,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1,0,1,0,1,0,0,1],
               [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,0,0,0,0,1,0,0,0,1,0,0,1],
               [1,1,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1,1,0,0,0,0,0,1,0,0,0,1,0,0,1],
               [1,0,0,1,1,0,0,0,0,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1],
               [1,0,0,0,1,1,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,1,0,0,1],
               [1,1,0,0,0,1,0,1,1,0,1,1,1,1,1,1,1,0,1,1,1,0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,1],
               [1,0,0,1,0,1,0,1,0,0,0,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,1],
               [1,1,1,1,0,1,0,1,0,0,1,1,0,1,1,0,1,0,1,1,1,0,1,0,1,0,1,0,1,1,0,1,0,1,0,0,0,1,1,0,1,0,0,0,0,1],
               [1,0,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0,0,0,1,1,1],
               [1,1,0,1,1,1,0,1,1,0,1,1,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,1,0,1,1,0,0,1,0,0,0,0,0,0,0,1,1,1],
               [1,1,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,0,1,1,0,0,0,0,1,1,1],
               [1,1,0,0,0,0,1,0,1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,0,0,0,1,0,1,0,0,1,0,1,1,0,0,1,1],
               [1,0,0,1,1,1,1,0,1,0,1,1,0,1,1,0,0,0,0,0,1,1,1,1,1,0,0,0,0,1,0,1,1,0,1,0,1,0,0,1,1,0,1,0,0,1],
               [1,0,1,1,0,0,0,0,1,0,0,1,0,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,0,1,0,1,0,1,0,1,0,0,0,1,0,0,1],
               [1,0,1,1,0,1,0,0,0,1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,0,1,1,0,1,0,0,0,1,0,0,1,1,0,0,1],
               [1,0,0,1,0,1,0,0,0,1,0,0,1,0,0,2,1,0,1,0,1,0,1,0,1,1,1,0,1,1,0,1,0,0,0,0,1,1,0,0,0,0,0,0,0,1],
               [1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,0,1,0,0,0,0,1,0,0,1,1,0,1],
               [1,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,1,0,0,1,0,1,0,1,0,0,1,1,1,1,0,0,1],
               [1,0,0,0,1,0,0,0,0,1,0,1,0,0,1,0,1,0,0,0,1,1,1,1,1,1,0,1,0,2,0,0,1,1,0,0,1,0,0,1,0,0,0,0,0,1],
               [1,0,1,1,1,0,1,1,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0,1,0,1,1,0,0,1],
               [1,0,1,0,0,0,1,0,0,1,0,1,1,0,1,1,1,0,1,0,1,0,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0,1,0,0,1],
               [1,0,1,1,1,0,0,0,0,0,0,0,1,0,1,0,1,0,0,0,1,1,1,0,0,0,0,0,0,1,0,1,0,1,1,1,0,0,0,0,0,1,1,0,0,1],
               [1,0,0,0,1,1,0,1,1,1,1,0,0,0,1,0,1,0,1,0,0,1,0,0,1,1,0,1,0,1,0,1,0,0,0,0,0,1,1,1,0,0,1,1,0,1],
               [1,1,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,1,1,0,0,0,1,0,1,0,0,0,0,1,0,1],
               [1,0,1,1,0,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,0,1,0,1,1,0,1,0,0,1,0,0,1,1,0,0,1,0,1,1,0,1,0,0,1,1],
               [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1,1,1,0,0,1,1,0,0,1,1,1,0,0,1,0,0,1,0,0,1,1],
               [1,0,1,1,1,1,0,1,1,1,0,1,1,0,1,0,1,0,1,0,1,1,1,0,1,0,0,0,0,1,1,1,0,0,1,1,0,1,1,0,0,1,1,0,0,1],
               [1,0,1,0,0,0,0,1,0,1,0,1,0,0,1,0,1,0,1,0,0,0,1,0,0,0,0,1,1,1,0,1,1,0,0,1,0,1,0,0,0,1,1,0,0,1],
               [1,0,1,1,0,1,1,1,0,1,0,0,0,0,1,0,0,0,0,0,1,0,1,1,0,1,0,0,0,1,0,1,1,1,0,1,0,0,1,1,0,0,1,1,1,1],
               [1,0,0,0,0,1,0,0,0,1,0,0,1,0,2,0,1,1,1,0,1,0,1,1,1,1,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1],
               [1,1,0,0,0,1,0,1,0,1,1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,1,0,1,1,1,1,1,0,1,0,1,0,0,1,0,0,1],
               [1,0,0,1,0,1,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,1,1,0,1,0,1,1,1,1,0,0,0,1,0,0,0,1,0,1,0,1,1,1,0,1],
               [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]];
             
const labyrinthe = new Labyrinthe(plan.length, plan[0].length, plan);

console.log(plan.length)
console.log(plan[0].length)

canvas.height = Math.trunc(Math.min(height, width)/labyrinthe.nbTiles)*labyrinthe.nbTiles;
canvas.width = Math.trunc(Math.min(height, width)/labyrinthe.nbTiles)*labyrinthe.nbTiles;

function creerImages(plan){
    let planImages = []
    plan.forEach(ligne => {
        planImages.push([])
        ligne.forEach(element => {
            if (element == 1){
                planImages[planImages.length-1].push(NouvelleImage(srcMurs))
            } else if (element == 0){
                planImages[planImages.length-1].push(NouvelleImage(srcSol))
            }else{
                planImages[planImages.length-1].push(NouvelleImage(srcEvenement))
            }
        });
    });
    return planImages
}

function NouvelleImage(src){
    let img = new Image();
    img.src = src;
    return img;
}

function PlacerImage(img, posX, posY, scale, dessin) {
    if (img.complete && img.naturalWidth > 0){
        dessin.drawImage(img, posX, posY, scale, scale)
    }else{
    img.onload = function() {
        dessin.drawImage(img, posX, posY, scale, scale);
    }};
}

function AfficherSol(labyrinthe, dessin, scale, nbTiles, personnage){
    let compteurX = 0;
    let compteurY = 0;
    const centre = Math.floor(nbTiles/2);
    labyrinthe.planImages.forEach(ligne => {
        compteurX = 0;
        ligne.forEach(image =>{
            if (afficherMap){
                PlacerImage(image, compteurX*scale, compteurY*scale, scale, dessin)
            }else{
                PlacerImage(image, (compteurX-personnage.posX + centre)*scale, (compteurY-personnage.posY + centre)*scale, scale, dessin)
            }
            compteurX++
        })
        compteurY++
    })
}

function AfficherTout(labyrinthe, dessin, personnage, scale){
    dessin.clearRect(0, 0, width, height)
    AfficherSol(labyrinthe, dessin, scale, nbTiles, personnage);
    personnage.afficher(dessin, scale)
}

window.addEventListener("keydown", (event) => {
    if (event.key === "z"){
        personnage.haut(labyrinthe)
    }else if (event.key === "s"){
        personnage.bas(labyrinthe)
    }else if (event.key === "d"){
        personnage.droit(labyrinthe)
    }else if (event.key === "q"){
        personnage.gauche(labyrinthe)
    }else if (event.key === " "){
        personnage.interaction()
    }
})

function update(){
    if (afficherMap){
        scale = Math.trunc(Math.min(height, width)/labyrinthe.nbTiles);
    }else{
        scale = Math.trunc(Math.min(height, width)/nbTiles);
    }
    AfficherTout(labyrinthe, dessin, personnage, scale);
    requestAnimationFrame(update);
}

function initialisation(){
    if (origine == "page_type"){
        personnage.posX = 3
        personnage.posY = 3
        if (!afficherMap){
            labyrinthe.x = 2
            labyrinthe.y = 2
        }
    }
    requestAnimationFrame(update);
}

let points = {"14,12" : "../html/iphone.html",
              "17,14" : "../html/bitcoin.html",
              "15,28" : "../html/Trounoir.html",
              "7,29"  : "../html/IA.html",
              "14,42" : "../html/ordimatiere.html",
              "29,31" : "../html/processeur.html",
              "43,16" : "../html/Antimatière.html",
              "37,0"  : "../univers_parallèles.html",}

let personnage =new Personnage(1, 1, srcPerso);

let scale = Math.trunc(Math.min(height, width)/labyrinthe.nbTiles);

initialisation();
