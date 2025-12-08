'use strict';

let secretNumber = Math.trunc(Math.random()*20) + 1;
let score = 20
let highScore = 0;

const setText = (className, text) => {
    document.querySelector(className).textContent = text;
}

const setStyles = (backgroundColor, numberWidth) => {
    document.querySelector('body').style.backgroundColor = backgroundColor;
    document.querySelector('.number').style.width = numberWidth;
}


document.querySelector('.check')
    .addEventListener(
        'click', 
        () => {
            const guess = Number(document.querySelector('.guess').value);

            if (!guess) {
                setText('.message', '🚩 No Number!');

            } else if (guess === secretNumber) {
                setText('.message', '🕺 Correct Number!');
                setText('.number', secretNumber);

                setStyles('#60b347', '30rem')

                if (score > highScore) {
                    highScore = score;
                    setText('.highscore', highScore);
                }
            
            } else if ( guess !== secretNumber) {
                if (score > 1 ){ 
                    const wrongAnswerMessage = guess > secretNumber ? '📈 Too high!' : '📉 Too low!';

                    setText('.message',wrongAnswerMessage);
                    score--;
                    setText('.score', score);

                } else { 
                    setText('.message', '🥸 You lost the game!');
                    setText('.score', 0);
                }
            } 
        }
    )

    document.querySelector('.again')
        .addEventListener(
            'click', 
            () => {
                score = 20;
                secretNumber = Math.trunc(Math.random()*20) + 1;

                setText('.message', 'Start guessing...');
                setText('.score', score);
                setText('.number', '?')
                document.querySelector('.guess').value = '';

                setStyles('#222', '15rem')
            }
        )