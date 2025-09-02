let counter = 0;
let intervalId;

    const button = document.getElementById('button');
    const counterDisplay = document.getElementById('clicks');

    function updateCounterDisplay() {
        counterDisplay.textContent = counter;
    };

    button.addEventListener('mousedown', () => {
        intervalId = setInterval(() => {
            counter++;
            updateCounterDisplay();
        }, 100); 
    });

    button.addEventListener('mouseup', () => {

        clearInterval(intervalId);
    });

    button.addEventListener('mouseleave', () => {
        clearInterval(intervalId);
    });

    button.addEventListener('click', function () {
        counter++
        counterDisplay.textContent = counter;
    });

    updateCounterDisplay();

