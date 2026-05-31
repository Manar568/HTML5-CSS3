var range = document.getElementsByClassName("userRange")[0]
var welcome=document.getElementsByTagName("h1")[0]
range.addEventListener('change',function(){
welcome.style.fontSize=this.value +"px"


})
var video=document.getElementById("vid")

document.body.addEventListener('keydown',function(e){

    if(e.key=='1')
    {
        video.currentTime=video.duration*.1;
    }
    if(e.key=='5')
    {
        video.currentTime=video.duration*.5;
    }
    if(e.key=='9')
    {
        video.currentTime=video.duration*.9;
    }
    

});