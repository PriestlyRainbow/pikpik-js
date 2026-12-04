let bgCanvas = document.getElementById("bg");
let bgCtx = bgCanvas.getContext("2d");
let scaleX = 0;
let scaleY = 0;

bgCanvas.style.transform = "scale(8)";

bgCtx.fillRect(0, 0, 16, 16);

const keysCode = {
    ARROW_LEFT: 37,
    ARROW_RIGHT: 39,
    ARROW_UP: 38,
    ARROW_DOWN: 40,
    SPACE: 32,

    A: 65,
    B: 66,
    C: 67,
    D: 68,
    E: 69,
    F: 70,
    G: 71,
    H: 72,
    I: 73,
    J: 74,
    K: 75,
    L: 76,
    M: 77,
    N: 78,
    O: 79,
    P: 80,
    Q: 81,
    R: 82,
    S: 83,
    T: 84,
    U: 85,
    V: 86,
    W: 87,
    X: 88,
    Z: 90,

    K0: 48,
    K1: 49,
    K2: 50,
    K3: 51,
    K4: 52,
    K5: 53,
    K6: 54,
    K7: 55,
    K8: 56,
    K9: 57,

    SHIFT: 16,
};

const mouse = {
    x: 0,
    y: 0,
    pressed: false,
    lastPressed: false
};

const keydown = [];
const lastKeydown = [];

document.addEventListener('mousemove', function(ev) {
    const rect = bgCanvas.getBoundingClientRect();
    scaleX = bgCanvas.width / rect.width;
    scaleY = bgCanvas.height / rect.height;
    mouse.x = (ev.clientX - rect.left) * scaleX;
    mouse.y = (ev.clientY - rect.top) * scaleY;
});

document.addEventListener('mousedown', function() {
    mouse.pressed = true;
});
   
document.addEventListener('mouseup', function() {
    mouse.pressed = false;
});

document.addEventListener('keydown', function(evento) {
    keydown[evento.keysCode] = true;
});

document.addEventListener('keyup', function(evento) {
    keydown[evento.keysCode] = false;
});



function press(key) {
    return keydown[key];
}

function tap(key) {
    return keydown[key] && !lastKeydown[key];
}
   
function mousePress() {
    return mouse.pressed;
}

function mouseTap() {
    return mouse.pressed && !mouse.lastPressed;
}

function updateSignal() {
    for (let i in this.keydown){
        lastKeydown[i] = keydown[i];
    }
    mouse.lastPressed = mouse.pressed;
}

function loop(){
    bgCtx.fillStyle = "red";

    if (mouseTap()) {
        let xpos = Math.trunc(mouse.x);
        let ypos = Math.trunc(mouse.y);
        bgCtx.fillRect(xpos, ypos, 1, 1);
        console.log("ddasdasdasd")
    }
    
    updateSignal();
    requestAnimationFrame(() => loop());
}



loop();
