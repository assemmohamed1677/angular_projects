(function () {
    let mail: string = "assem@mail.com";
    let pass: string = "123";

    let submit = document.querySelector(".submit") as HTMLButtonElement;
    let signSection = document.querySelector(".sign-section") as HTMLElement;
    let questionNumSection = document.querySelector(".question-num-section") as HTMLElement;
    let numButton = document.querySelector("#num-button") as HTMLButtonElement;
    let quizSection = document.querySelector(".quiz") as HTMLElement;
    let resultSection = document.querySelector(".result-section") as HTMLElement;
    
    let quesText = document.querySelector(".ques_text") as HTMLElement;
    let currentSpan = document.querySelector(".current") as HTMLElement;
    let userAnswerInput = document.querySelector("#user-answer") as HTMLInputElement;
    let checkBtn = document.querySelector("#check-answer") as HTMLButtonElement;
    let resultText = document.querySelector(".result-text") as HTMLElement;

    let questionsArray = ["what is 3+3", "what is 5-4", "what is 2*2", "what is 12 / 2", "what is 7% 3" ,"2+2*5" ];
    let answerArray = [6, 1, 4, 6, 1 ,12];

    let totalQuestions: number = 0;
    let currentIndex: number = 0;
    let score: number = 0;
    let guessNum = 0;

    submit.onclick = function (e) {
        e.preventDefault();
        let mailInput = (document.querySelector(".mail") as HTMLInputElement).value;
        let passInput = (document.querySelector(".pass") as HTMLInputElement).value;

        if (mailInput === mail && passInput === pass) {
            signSection.style.display = "none";
            questionNumSection.style.display = "block";
        } else {
            guessNum += 1;
            if (guessNum >= 3) {
                alert("Too many attempts. Refresh the page.");
                submit.disabled = true;
            } else {
                alert("Wrong email or password!");
            }
        }
    };

    numButton.onclick = function () {
        let selectValue = (document.querySelector(".form-select") as HTMLSelectElement).value;
        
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
        } else {
            showFinalResult();
        }
    }

    checkBtn.onclick = function () {
        let userVal = Number(userAnswerInput.value);

        if (userVal === answerArray[currentIndex]) {
            score++;
            console.log("Correct!");
        } else {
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