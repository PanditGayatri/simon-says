
let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","purple","green"]

let started= false;
let level=0;

let h3= document.querySelector("h3");

document.addEventListener("keypress",()=>{
    if(started==false){
        console.log("Game Started");
        started=true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash");
    },250)
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(()=>{
        btn.classList.remove("userflash");
    },250)
};

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText= `Level ${level}`;

    let randIdx= Math.floor(Math.random()*4);
    let randColor= btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
};

function checkAns(idx){
    if (userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(() => {
                levelUp();
            }, 1000);
        }
    }else{
        h3.innerHTML= `Game Over! Your score: <b>${level}<b> <br> Press any key to restart`;
        document.body.style.backgroundColor = "red";
        setTimeout(() => {
            document.body.style.backgroundColor = "white";
        }, 150);-
        reset();
    }
};

function btnPress(){
    let btn= this;
    userFlash(btn);

    userColor= btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length -1);
};

let allBtns= document.querySelectorAll(".btn");
for (let btn of allBtns){
    btn.addEventListener("click", btnPress);
};

function reset(){
    started= false;
    level=0;
    gameSeq=[];
    userSeq=[];
}
