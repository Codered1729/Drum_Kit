

const drumno = document.querySelectorAll(".drum").length

for(var i = 0 ; i < drumno; i++){

    document.querySelectorAll(".drum")[i].addEventListener("click",function(){

        
        var key = this.innerHTML;
        makesound(key);
        flash(key);

        
    })

}


document.addEventListener("keydown", function(Event){
    makesound(Event.key)
    flash(Event.key)
})

function makesound(key){

    switch(key){
            case 'w': new Audio("sounds/crash.mp3").play(); break;
            case 'a': new Audio("sounds/kick-bass.mp3").play(); break;
            case 's': new Audio("sounds/snare.mp3").play(); break;
            case 'd': new Audio("sounds/tom-1.mp3").play(); break;
            case 'j': new Audio("sounds/tom-2.mp3").play(); break;
            case 'k': new Audio("sounds/tom-3.mp3").play(); break;
            case 'l': new Audio("sounds/tom-4.mp3").play(); break;

        }

}

function flash(key){
    var active = document.querySelector("."+key);
    active.classList.add("pressed");

    setTimeout(function(){
        active.classList.remove("pressed")
    }, 100)
}


