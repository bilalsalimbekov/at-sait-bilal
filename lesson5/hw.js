let audioCtx;

// Үндү иштетүү (Браузер коопсуздугу үчүн колдонуучу басканда башталат)
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playBeep(freq = 400, duration = 0.1) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function push(val) {
    playBeep(600);
    document.getElementById('screen').value += val;
    document.getElementById('status').innerText = "INPUT_RECEIVED...";
}

function clearAll() {
    playBeep(200, 0.3);
    document.getElementById('screen').value = '';
    document.getElementById('status').innerText = "MEMORY_CLEARED";
}

function back() {
    playBeep(300);
    let v = document.getElementById('screen').value;
    document.getElementById('screen').value = v.substring(0, v.length - 1);
}

function result() {
    playBeep(800, 0.2);
    let screen = document.getElementById('screen');
    let status = document.getElementById('status');
    try {
        let res = eval(screen.value);
        screen.value = res;
        status.innerText = "CALCULATION_SUCCESSFUL";
    } catch(e) {
        screen.value = "ERROR";
        status.innerText = "SYNTAX_CRITICAL_FAILURE!";
    }
}
