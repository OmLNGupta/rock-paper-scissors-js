let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const drawGame = () => {
    // console.log("🏳️Its Draw 👻");
    msg.innerText="🏳️Its Draw 👻";
    msg.style.backgroundColor = "#861657";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        // console.log("🥳 Hurray !! You Won !!!👏");
        msg.innerText = `🥳 Hurray !! You Won !!!👏 Your ${userChoice} beat ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        // console.log("🤧 Better luck next time 👍");
        msg.innerText = `🤧 Better luck next time 👍 ${compChoice} beat your ${userChoice}` ;
        msg.style.backgroundColor = "red";
    }
}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
}

const playGame = (userChoice) => {
    // console.log("User Choice : ", userChoice);
    const compChoice = genCompChoice();
    // console.log("Computer Choice : ", compChoice);

    if (userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
        userWin = compChoice === "scissors" ? false : true;
        }else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }

}

choices.forEach((choice) => {
    // console.log(choice)
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("Move played");
        playGame(userChoice);
    })
})