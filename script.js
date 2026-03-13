function irJogos(){
window.location.href = "jogos.html"
}

const pesquisa = document.getElementById("pesquisa")

if(pesquisa){

pesquisa.addEventListener("keyup", function(){

let filtro = pesquisa.value.toLowerCase()
let jogos = document.querySelectorAll(".card")

jogos.forEach(function(jogo){

let texto = jogo.innerText.toLowerCase()

if(texto.includes(filtro)){
jogo.style.display="block"
}else{
jogo.style.display="none"
}

})

})

}