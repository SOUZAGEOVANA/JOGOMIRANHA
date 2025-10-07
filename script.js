const Background = document.querySelector(".plano-fundo");
const Backgrounds =[
'./maps/map 01.gif',
'./maps/mapa 02.gif',
'./maps/mpe 03.gif'

] 

const random = Math.floor(Math.random() * Backgrounds.length)
Background.src = Backgrounds[random]


const Character = document.querySelector(".personagem")

const position ={
    top: 600, //top do SEU css
    left: 0
}

function Move (top,left){
    //função para meu personagem se mover;
    Character.style.top = top + "px";
    Character.style.left = left + "px"
}

document.addEventListener('keydown',(event)=>{
   if (event.key == "ArrowLeft"){
    position.left -= 10
    console.log(position.left)

    Character.src="./hero/walk.gif"
   }
   else if (event.key == "ArrowRight"){
    position.left += 10
    console.log(position.left)

    Character.src="./hero/walk.gif"

   }
   Move(position.top,position.left)
    
}) 