const quizData = [
    { question: "Is a potato a fruit?", answer: false },
    { question: "Are oranges high in Vitamin C?", answer: true },
    { question: "Does FreshGrow use e-bikes?", answer: true }
];

function w3_open() {
    const sidebar = document.getElementById("mySidebar"); 
    if (sidebar) sidebar.style.display = "block";
}

function w3_close() {
    const sidebar = document.getElementById("mySidebar");
    if (sidebar) sidebar.style.display = "none";
}

function toggleTheme() {
    const body = document.body;
    body.classList.toggle("dark-theme");
    
    const themeBtn = document.getElementById('theme-toggle');
    
    if (body.classList.contains("dark-theme")) {
        themeBtn.innerText = "Light theme";
    } else {
        themeBtn.innerText = "Dark theme";
    }
}

function calculateDiscount() {
    const quizContainer = document.querySelector('#quiz-container'); 
    const resultDiv = document.getElementById('quiz-result');
    const allParagraphs = document.getElementsByTagName('p'); 
    const inputs = document.querySelectorAll('input[type="radio"]:checked');

    while (resultDiv.firstChild) {
        resultDiv.removeChild(resultDiv.firstChild);
    }

    let correctAnswers = 0;
    
    for (let i = 0; i < inputs.length; i++) {
        const questionIndex = parseInt(inputs[i].getAttribute('name').replace('q', ''));
        const userAnswer = (inputs[i].value === 'true');

        if (userAnswer !== quizData[questionIndex].answer) {
            continue; 
        }
        correctAnswers++;
    }

    let discountPercent;
    switch (correctAnswers) {
        case 3:
            discountPercent = 20;
            break; 
        case 2:
            discountPercent = 10;
            break;
        case 1:
            discountPercent = 5;
            break;
        default:
            discountPercent = 0;
    }

    const message = document.createElement('h3'); 
    message.className = "discount-message"; 
    message.textContent = "Your total discount: " + discountPercent + "%!";
    
    if (discountPercent > 0) {
        message.style.color = "#4CAF50";
    } else {
        message.style.color = "red";
    }
    
    resultDiv.appendChild(message);
}

document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
    
    const importantBtns = document.getElementsByClassName('btn-important');
    if (importantBtns.length > 0) {
        console.log("Important buttons found: " + importantBtns.length);
    }
});