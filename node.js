let upload = document.getElementById("upload");
let photo = document.getElementById("userPhoto");

upload.onchange = function(){
let file = upload.files[0];
let reader = new FileReader();

reader.onload = function(e){
photo.src = e.target.result;
}

reader.readAsDataURL(file);
}

function downloadImage(){

html2canvas(document.getElementById("capture")).then(function(canvas){

let link = document.createElement("a");
link.download = "photo-frame.png";
link.href = canvas.toDataURL();
link.click();

});

}