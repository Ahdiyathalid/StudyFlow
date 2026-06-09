const canvas =
document.getElementById("canvas");

const ctx =
canvas.getContext("2d");

function resizeCanvas(){

    canvas.width =
    canvas.offsetWidth;

    canvas.height =
    canvas.offsetHeight;

}

resizeCanvas();

window.addEventListener(
"resize",
resizeCanvas
);

let drawing = false;

let erasing = false;

ctx.lineWidth = 3;

ctx.lineCap = "round";

function startDraw(e){

    drawing = true;

    draw(e);

}

function stopDraw(){

    drawing = false;

    ctx.beginPath();

}

function draw(e){

    if(!drawing) return;

    const rect =
    canvas.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    ctx.strokeStyle =
    erasing
    ? "#ffffff"
    : "#2563eb";

    ctx.lineTo(x,y);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(x,y);

}

canvas.addEventListener(
"mousedown",
startDraw
);

canvas.addEventListener(
"mouseup",
stopDraw
);

canvas.addEventListener(
"mouseout",
stopDraw
);

canvas.addEventListener(
"mousemove",
draw
);

canvas.addEventListener(
"touchstart",
(e)=>{

    e.preventDefault();

    const touch =
    e.touches[0];

    startDraw({
        clientX:touch.clientX,
        clientY:touch.clientY
    });

}
);

canvas.addEventListener(
"touchmove",
(e)=>{

    e.preventDefault();

    const touch =
    e.touches[0];

    draw({
        clientX:touch.clientX,
        clientY:touch.clientY
    });

}
);

canvas.addEventListener(
"touchend",
stopDraw
);

const penTool =
document.getElementById(
"penTool"
);

const eraserTool =
document.getElementById(
"eraserTool"
);

const clearBoard =
document.getElementById(
"clearBoard"
);

penTool.addEventListener(
"click",()=>{

    erasing = false;

});

eraserTool.addEventListener(
"click",()=>{

    erasing = true;

});

clearBoard.addEventListener(
"click",()=>{

    ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
    );

});

function saveCanvas(){

    localStorage.setItem(
    "canvasData",
    canvas.toDataURL()
    );

}

canvas.addEventListener(
"mouseup",
saveCanvas
);

window.addEventListener(
"load",()=>{

    const data =
    localStorage.getItem(
    "canvasData"
    );

    if(data){

        const img =
        new Image();

        img.src = data;

        img.onload = ()=>{

            ctx.drawImage(
            img,
            0,
            0
            );

        };

    }

});