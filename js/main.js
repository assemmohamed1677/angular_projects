(function () {
    let mail = "assem@mail.com";
    let pass = "123";
    let submit = document.querySelector(".submit");
    let signSection = document.querySelector(".sign-section");
    let questionNumSection = document.querySelector(".question-num-section");
    let numButton = document.querySelector("#num-button");
    let quizSection = document.querySelector(".quiz");
    let resultSection = document.querySelector(".result-section");
    let quesText = document.querySelector(".ques_text");
    let currentSpan = document.querySelector(".current");
    let userAnswerInput = document.querySelector("#user-answer");
    let checkBtn = document.querySelector("#check-answer");
    let resultText = document.querySelector(".result-text");
    let questionsArray = ["what is 3+3", "what is 5-4", "what is 2*2", "what is 12 / 2", "what is 7% 3", "2+2*5"];
    let answerArray = [6, 1, 4, 6, 1, 12];
    let totalQuestions = 0;
    let currentIndex = 0;
    let score = 0;
    let guessNum = 0;
    submit.onclick = function (e) {
        e.preventDefault();
        let mailInput = document.querySelector(".mail").value;
        let passInput = document.querySelector(".pass").value;
        if (mailInput === mail && passInput === pass) {
            signSection.style.display = "none";
            questionNumSection.style.display = "block";
        }
        else {
            guessNum += 1;
            if (guessNum >= 3) {
                alert("Too many attempts. Refresh the page.");
                submit.disabled = true;
            }
            else {
                alert("Wrong email or password!");
            }
        }
    };
    numButton.onclick = function () {
        let selectValue = document.querySelector(".form-select").value;
        if (selectValue === "Open this select menu") {
            alert("Please choose a number of questions!");
            return;
        }
        totalQuestions = Number(selectValue);
        questionNumSection.style.display = "none";
        quizSection.style.display = "block";
        displayCurrentQuestion();
    };
    function displayCurrentQuestion() {
        if (currentIndex < totalQuestions) {
            currentSpan.innerText = (currentIndex + 1).toString();
            quesText.innerText = questionsArray[currentIndex];
            userAnswerInput.value = "";
            userAnswerInput.focus();
        }
        else {
            showFinalResult();
        }
    }
    checkBtn.onclick = function () {
        let userVal = Number(userAnswerInput.value);
        if (userVal === answerArray[currentIndex]) {
            score++;
            console.log("Correct!");
        }
        else {
            console.log("Wrong!");
        }
        currentIndex++;
        displayCurrentQuestion();
    };
    function showFinalResult() {
        quizSection.style.display = "none";
        resultSection.style.display = "block";
        resultText.innerText = `You scored ${score} out of ${totalQuestions}`;
    }
})();
