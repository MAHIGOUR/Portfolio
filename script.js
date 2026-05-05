const text = "Hi, I'm Mahi!";
const heading = document.getElementById("heading");

let index =0;

function texteffect(){
    if(index < text.length){
        heading.innerHTML +=text.charAt(index);
        index++;
        setTimeout(texteffect,60);
    }
}
texteffect();