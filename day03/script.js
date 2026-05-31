document.getElementById("btn").addEventListener('click',function (){

document.getElementsByClassName("name")[0].classList.add("hide");



})


document.getElementById("profileImg").addEventListener('click',function (){

document.getElementsByClassName("name")[0].classList.remove("hide");



})
// //////////////////////////fffaaann//////




var img= document.getElementById("fanImg")

document.getElementById('speed0').addEventListener('click', function () {
    img.className = '';
})

document.getElementById('speed1').addEventListener('click', function () {
    img.className = 'speed1';
})

document.getElementById('speed2').addEventListener('click', function () {
    img.className = 'speed2';

})
document.getElementById('speed3').addEventListener('click', function () {
    img.className = 'speed3';

})


// ///////////////////////////////////////


var rightEye = document.getElementById('rightEye');
var leftEye = document.getElementById('leftEye');
var mouth = document.getElementById('mouth');
var tooltip = document.getElementById('tooltip');

rightEye.addEventListener('mouseover', function (e) {
    rightEye.style.fill = 'red';
    tooltip.textContent = 'Right Eye';
    tooltip.style.display = 'block';
    tooltip.style.left = e.clientX + 10 + 'px';  
    tooltip.style.top  = e.clientY + 10 + 'px'; 
});

rightEye.addEventListener('mouseout', function () {
    rightEye.style.fill = '';
    tooltip.style.display = 'none';
});

leftEye.addEventListener('mouseover', function (e) {
    leftEye.style.fill = 'red';
    tooltip.textContent = 'Left Eye';
    tooltip.style.display = 'block';
    
    tooltip.style.left = e.clientX + 10+ 'px';  
    tooltip.style.top  = e.clientY + 10+ 'px'; 
});

leftEye.addEventListener('mouseout', function () {
    leftEye.style.fill = '';
    tooltip.style.display = 'none';
});

mouth.addEventListener('mouseover', function (e) {
    mouth.style.stroke = 'red';
    tooltip.textContent = 'Mouth';
    tooltip.style.display = 'block';
    
    tooltip.style.left = e.clientX + 10 + 'px';  
    tooltip.style.top  = e.clientY + 10 + 'px'; 
});

mouth.addEventListener('mouseout', function () {
    mouth.style.stroke = 'black';
    tooltip.style.display = 'none';
});




// canvas*****//////////




var canvas = document.getElementById("board");
var ctx = canvas.getContext("2d");

var colorPicker = document.getElementById("colorPicker");
var images = document.querySelectorAll("img");

let selectedImage = null;


colorPicker.addEventListener("input", () => {
    ctx.fillStyle = colorPicker.value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});


images.forEach(img => {
    img.addEventListener("click", () => {
        selectedImage = img;
    });
});


canvas.addEventListener("click", (e) => {
    if (!selectedImage) return;

    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    ctx.drawImage(selectedImage, x - 25, y - 25, 50, 50);
});
