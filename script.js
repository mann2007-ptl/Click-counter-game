let current = document.querySelector("#currentScore");
let highest = document.querySelector("#highScore");
let clickButton = document.querySelector('#clickButton');
let startButton = document.querySelector('#startButton');
let resetButton = document.querySelector('#resetButton');
let time = document.querySelector('#timer');
let message = document.querySelector("#statusMessage");
let video=document.querySelector(".video");
let onesecond=document.querySelector(".one-second");

let countdown;
let score = 0;
let highScore;

let value = localStorage.getItem("Highest");

if (value !== null) {
    highScore = value;
} else {
    highScore = 0;
}
highest.innerText = highScore;

startButton.addEventListener('click', () => {

    // 2. "Click Me!" Message Flashes on Start
    onesecond.textContent="Click Me!!"

    let second=setTimeout(()=>{
        onesecond.textContent="";
        clearInterval(second); 
    },1000)

    // video.style.display="none";
    message.innerText="Game in progress... Click fast!";
    clickButton.disabled = false;
    score = 0;
    current.innerText = 0;

    let count = 10;
    time.innerText = count;

    clearInterval(countdown);

    countdown = setInterval(() => {
        count--;
        time.innerHTML = count;
        if (count <= 0) {
            clearInterval(countdown);
            clickButton.disabled = true;
            if (score > highScore) {
                localStorage.setItem("Highest", score);
                highest.innerText = score;
                highScore = score;
                message.innerText=`🎉 New High Score: ${highScore}! Amazing`;
                // video.style.display="flex";


                // 6. Confetti on New High Score
                document.body.style.background = 'gold';
                setTimeout(()=>{
                   document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                },1000);


            }
            else{
                message.innerText=`Game Over! Your score: ${score}`;
            }


            // 4. Show Clicks Per Second (CPS)
            let cps=score/10;
            onesecond.textContent=`you clicked ${cps} times per second...`;


            // 5. Start Button Says "Play Again" After Game
            startButton.innerText='PLAY AGAIN!!';
        }
    }, 1000);
})

clickButton.addEventListener('click', () => {

    // 3. Button Grows When You Click

    clickButton.style.transform='scale(1.1)';
    setTimeout(()=>{
        clickButton.style.transform='scale(1)';
    },100)
    

    score++;
    current.innerText = score;

    //1. Click Counter Turns Red When > 20
    if(score > 20){
        current.style.color='red';
    }
    else{
        current.style.color='white';
    }
})

resetButton.addEventListener('click',()=>{
    highScore=0;
    highest.innerText = highScore;
    localStorage.removeItem("Highest");
    // video.style.display="none";
})





























