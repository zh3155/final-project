
const b1=document.getElementById('b1');
const b2=document.getElementById('b2');
const b3=document.getElementById('b3');
const b4=document.getElementById('b4');
const msg=document.getElementById('msg');
const sc=document.getElementById('score');
const rnd=document.getElementById('round');
let result=[];
let score=0;
let round=0;
let used=0;
b2.disabled=true;
b3.disabled=true;
function roll_dice(){
    let arr=[];
    for(let i=0; i<5; i++){
        arr.push(Math.floor(Math.random()*6)+1);
    }
    result=arr;
    msg.textContent=result.join(', ');
    b1.disabled=true;
    b2.disabled=false;
    if (used==0){
        b3.disabled=false;
    }
}
function accept(){
    let counts = [0, 0, 0, 0, 0, 0, 0];
    for (let num of result) {
        counts[num]++;
    }
    let sorted = [...new Set(result)].sort((a, b) => a - b);
    let max = Math.max(...result);

    // 5 of a kind
    if (counts.includes(5)) {
        score += 50;
        msg.textContent="Yahtzee! +50pt.";
    }

    // 4 of a kind
    else if (counts.includes(4)) {
        score += 40;
        msg.textContent="Four of a kind! +40pt.";
    }

    // Straight
    else if (sorted.join("") === "12345" || sorted.join("") === "23456") {
        score += 35;
        msg.textContent="Straight! +35pt.";
    }

    // Full house
    else if (counts.includes(3) && counts.includes(2)) {
        score += 30;
        msg.textContent="Full house! +30pt.";
    }

    // 3 of a kind
    else if (counts.includes(3)) {
        score += 20;
        msg.textContent="Three of a kind! +20pt.";
    }

    else{
        score += max;
        msg.textContent="High Card. +"+max+"pt.";
    }
    sc.textContent="Your score: "+score;
    round+=1;
    rnd.textContent='Round: '+round;
    b1.disabled=false;
    b2.disabled=true;
    b3.disabled=true;
}
function chance(){
    used=1;
    t=result.reduce((a, b) => a + b, 0);
    score+=t;
    msg.textContent="You used the chance to sum up the result. +"+t+"pt.";
    sc.textContent="Your score: "+score;
    b1.disabled=false;
    b2.disabled=true;
    b3.disabled=true;
    round+=1;
    rnd.textContent='Round: '+round;
}
function restart(){
    score=0;
    used=0;
    round=0;
    result=[];
    b1.disabled=false;
    b2.disabled=true;
    b3.disabled=true;
    msg.textContent="Click roll dice to start the game. Click play again to reset the game.";
    sc.textContent="Your score: "+score;
    rnd.textContent='Round: '+round;
}

b1.addEventListener("click", roll_dice);
b2.addEventListener("click", accept);
b3.addEventListener("click", chance);
b4.addEventListener("click", restart);
