const cat = document.getElementById("catImage");

function trackMouse(event) {
    let x = event.clientX;
    let y = event.clientY;

    cat.style.left = (x - 100) + "px";
    cat.style.top = (y - 30) + "px";
}

document.addEventListener("mousemove", trackMouse);