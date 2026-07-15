// ==============================
// QUIZ QUESTIONS
// ==============================

let quizData = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyperlinks and Text Markup Language",
"Hyper Tool Markup Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which language is used for styling web pages?",
options:[
"HTML",
"CSS",
"Java",
"Python"
],
answer:"CSS"
},

{
question:"Which language is used to make websites interactive?",
options:[
"Python",
"JavaScript",
"C++",
"Java"
],
answer:"JavaScript"
},

{
question:"Which company developed JavaScript?",
options:[
"Google",
"Microsoft",
"Netscape",
"Apple"
],
answer:"Netscape"
},

{
question:"Which HTML tag creates the largest heading?",
options:[
"<h6>",
"<heading>",
"<h1>",
"<head>"
],
answer:"<h1>"
},

{
question:"Which CSS property changes text color?",
options:[
"text-color",
"font-color",
"color",
"background"
],
answer:"color"
},

{
question:"Which symbol is used for single-line comments in JavaScript?",
options:[
"//",
"#",
"<!-- -->",
"**"
],
answer:"//"
},

{
question:"Which method selects an element using its id?",
options:[
"querySelector()",
"getElementById()",
"getElementsByClassName()",
"selectById()"
],
answer:"getElementById()"
},

{
question:"Which keyword declares a constant in JavaScript?",
options:[
"var",
"let",
"const",
"constant"
],
answer:"const"
},

{
question:"Which company developed Java?",
options:[
"IBM",
"Microsoft",
"Sun Microsystems",
"Google"
],
answer:"Sun Microsystems"
}

];

// ==============================
// SHUFFLE QUESTIONS
// ==============================

function shuffleQuestions(){

quizData.sort(()=>Math.random()-0.5);

}

// ==============================
// DOM ELEMENTS
// ==============================

const startScreen=document.getElementById("start-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");

const startBtn=document.getElementById("start-btn");
const nextBtn=document.getElementById("next-btn");
const restartBtn=document.getElementById("restart-btn");

const question=document.getElementById("question");
const options=document.getElementById("options");

const counter=document.getElementById("question-counter");
const timerText=document.getElementById("timer");
const progressBar=document.getElementById("progress-bar");

const finalScore=document.getElementById("final-score");
const percentage=document.getElementById("percentage");
const performance=document.getElementById("performance");
const highScore=document.getElementById("high-score");

// ==============================
// VARIABLES
// ==============================

let currentQuestion=0;
let score=0;
let selectedAnswer="";
let timer=15;
let interval;

// ==============================
// START QUIZ
// ==============================

startBtn.addEventListener("click",()=>{

shuffleQuestions();

startScreen.classList.remove("active");
quizScreen.classList.add("active");

loadQuestion();

});

// ==============================
// LOAD QUESTION
// ==============================

function loadQuestion(){

clearInterval(interval);

timer=15;

timerText.innerHTML="⏰ "+timer;

interval=setInterval(updateTimer,1000);

selectedAnswer="";

let q=quizData[currentQuestion];

question.innerHTML=q.question;

counter.innerHTML=`Question ${currentQuestion+1} / ${quizData.length}`;

progressBar.style.width=((currentQuestion+1)/quizData.length)*100+"%";

options.innerHTML="";

q.options.forEach(option=>{

const div=document.createElement("div");

div.classList.add("option");

div.innerHTML=option;

div.addEventListener("click",()=>selectOption(div,option));

options.appendChild(div);

});

}

// ==============================
// SELECT OPTION
// ==============================

function selectOption(div,option){

if(selectedAnswer!=="") return;

selectedAnswer=option;

const allOptions=document.querySelectorAll(".option");

allOptions.forEach(opt=>{

if(opt.innerHTML===quizData[currentQuestion].answer){

opt.classList.add("correct");

}

if(opt.innerHTML===option && option!==quizData[currentQuestion].answer){

opt.classList.add("wrong");

}

opt.style.pointerEvents="none";

});

}

// ==============================
// TIMER
// ==============================

function updateTimer(){

timer--;

timerText.innerHTML="⏰ "+timer;

if(timer<=0){

clearInterval(interval);

nextQuestion();

}

}
// ==============================
// NEXT QUESTION
// ==============================

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {

    clearInterval(interval);

    // Check answer
    if (selectedAnswer === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// ==============================
// SHOW RESULT
// ==============================

function showResult() {

    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    progressBar.style.width = "100%";

    finalScore.innerHTML = `Score : ${score} / ${quizData.length}`;

    let percent = Math.round((score / quizData.length) * 100);

    percentage.innerHTML = percent + "%";

    // Performance Message
    if (percent === 100) {
        performance.innerHTML = "🏆 Perfect Score!";
    }
    else if (percent >= 90) {
        performance.innerHTML = "🌟 Outstanding!";
    }
    else if (percent >= 80) {
        performance.innerHTML = "🎉 Excellent Work!";
    }
    else if (percent >= 70) {
        performance.innerHTML = "👍 Great Job!";
    }
    else if (percent >= 60) {
        performance.innerHTML = "😊 Good Attempt!";
    }
    else if (percent >= 40) {
        performance.innerHTML = "🙂 Keep Practicing!";
    }
    else {
        performance.innerHTML = "📚 Don't Give Up!";
    }

    // High Score
    let best = localStorage.getItem("highScore") || 0;

    if (score > best) {
        best = score;
        localStorage.setItem("highScore", best);
    }

    highScore.innerHTML = best;

    // Confetti Celebration
    if (percent >= 80 && typeof confetti === "function") {

        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.6 }
        });

    }
}

// ==============================
// RESTART QUIZ
// ==============================

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";

    clearInterval(interval);

    resultScreen.classList.remove("active");
    startScreen.classList.add("active");

});

// ==============================
// ENTER KEY SUPPORT
// ==============================

document.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        if (quizScreen.classList.contains("active")) {
            nextQuestion();
        }

    }

});

// ==============================
// OPTIONAL:
// PRESS SPACE TO START QUIZ
// ==============================

document.addEventListener("keydown", function (e) {

    if (e.code === "Space" && startScreen.classList.contains("active")) {

        e.preventDefault();
        startBtn.click();

    }

});
