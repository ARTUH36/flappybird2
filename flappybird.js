console.log("hello")

// document.addEventListener("DOMContentLoaded", () => {
//     document.all[11].textContent = 'Lol'
//     console.dir(document.all[11])
//     const btn = document.getElementById("btn");

//     const text = document.getElementById("text");
//     btn.addEventListener("click", () => {
//         text.textContent = "Привіт";
// });

// })

const game = document.getElementById("game");
const pipesPos = [500, 700, 900, 1100, 1300]; // початкові X координати
const pipeHeight = 170;
const bird = document.getElementById("bird");
let counter = 0

const score = document.getElementById("score");


let pipes = [];

// створюємо колони
for (let x of pipesPos) {
    const topPipe = document.createElement("div");
    topPipe.classList.add("pipe", "top");
    topPipe.style.height = (Math.random() * (pipeHeight + 170)) + "px";
    topPipe.style.left = x + "px";
    game.appendChild(topPipe);

    const bottomPipe = document.createElement("div");
    bottomPipe.classList.add("pipe", "bottom");
    bottomPipe.style.height = (680 - parseInt(topPipe.style.height) - 150) + "px"; // 100px дірка
    bottomPipe.style.left = x + "px";
    game.appendChild(bottomPipe);

    pipes.push({top: topPipe, bottom: bottomPipe, passed: false});
}
let check = false
let passed = false
// рух

clouds = []

for (let i = 0; i < 10; i++) {
    const cloud = document.createElement("div")
    cloud.classList.add("cloud")
    cloud.style.top = (Math.random() * 680) + "px"
    cloud.style.left = (Math.random() * 1580) + "px"
    game.appendChild(cloud)

    clouds.push(cloud)
}



let bottomPipeTop = 0
function movePipes() {
    for (let pipe of pipes) {
        for (let cl of clouds) {
            let clleft = parseInt(cl.style.left)
            clleft --
            cl.style.left = clleft + "px"
            if (parseInt(cl.style.left) < -100) {
                cl.style.left = 1400 + "px"
            }


        }
        bottomPipeTop = 680 - parseInt(pipe.bottom.style.height)
        let left = parseInt(pipe.top.style.left); // беремо поточну координату

        left -= 2; // швидкість руху
        






        if (left < -60) { // коли колона за межами лівого краю
            left = 1200; // повертаємо праворуч
            pipe.passed = false

        }
        pipe.top.style.left = left + "px";
        pipe.bottom.style.left = left + "px";
        if (left < 154 && pipe.passed !==true && left > 130)  {
            pipe.passed = true
            counter++
            score.textContent = counter 

            pipe.bottom.style.height = parseInt(pipe.top.style.height) - 100 + "px"; 
            setTimeout(() => {
                pipe.top.style.height = (Math.random() * (pipeHeight + 170)) + "px";
                pipe.bottom.style.height = (680 - parseInt(pipe.top.style.height) - 150) + "px";
            }, 500);
            // 100px дірка


        }
    }
}




// запускаємо рух
setInterval(movePipes, 20); // кожні 20мс

let y = parseInt(window.getComputedStyle(bird).top);

function OnClick() {
    document.addEventListener("click", () => {
        y -= 30;
        console.log(y)
        bird.style.top = y + "px"

    })
}

OnClick();

function gravity() {
    
        y += 2
        bird.style.top = y + "px"

    }

setInterval(gravity, 20);

function End() {

    for (let pipe of pipes) {
        if ((parseInt(pipe.bottom.style.left) < 160 && 680 - parseInt(pipe.bottom.style.height) < y + 20 && pipe.passed !== true) || ((parseInt(pipe.top.style.left) < 160 && parseInt(pipe.top.style.height) > y - 20 && pipe.passed !== true))) {
            console.log("game over: bird y " + y + " " + "column -y " + pipe.bottom.style.height + "column +y " + pipe.top.style.height)
            location.reload()

        }
    }

}

setInterval(End, 2);