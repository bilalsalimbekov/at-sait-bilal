const display = document.getElementById('display');

// Сандарды же белгилерди экранга кошуу
function append(val) {
    // Эгер экранда "Error" турса, аны тазалап анан жазат
    if (display.value === "Error") display.value = "";
    display.value += val;
}

// Экранды толук тазалоо
function clearDisplay() {
    display.value = '';
}

// Акыркы символду өчүрүү (Backspace)
function del() {
    display.value = display.value.slice(0, -1);
}

// Негизги эсептөө функциясы
function calculate() {
    try {
        // eval() аркылуу математикалык сапты эсептөө
        let result = eval(display.value);
        
        // Жыйынтыкты чыгаруу
        display.value = result;

        // "Мощный" эффект: Жыйынтык чыкканда үн менен айтуу (браузер колдосо)
        if ('speechSynthesis' in window) {
            let utterance = new SpeechSynthesisUtterance(result);
            utterance.rate = 1.2; 
            window.speechSynthesis.speak(utterance);
        }

    } catch (error) {
        display.value = "Error";
        // 1 секунддан кийин экранды тазалоо
        setTimeout(clearDisplay, 1000);
    }
}
