// O texto
let titulo = document.getElementById("titulo")
alert (titulo.innerText)
titulo.innerText="Sistema Online"

let status = document.querySelectorAll(".status")
for (let i=0; i<status.length; i++){
status[i].innerText="Online";
status[i].style.color="green";
status[i].style.fontWeight="Bold";
}

let item = document.querySelectorAll(".item")
    item[0].style.color="red";
    item[1].style.color="blue";
    item[2].style.color="green";

for (let i=0; i<item.length; i++){
	item[i].style.fontWeight="bold";
}

let mensagem = document.getElementById("mensagem")
let nome=prompt("Digite um nome")
mensagem.innerText="Ola " +nome

let texto = document.querySelectorAll(".texto")
for (let i=0; i<texto.length; i++){
	texto[i].style.color="purple";
	texto[i].style.fontSize="20px";
}

let linha = document.querySelectorAll(".linha")
for (let i=0; i<linha.length; i++){
if (i%2 == 0){
	linha[i].style.color="grey"
}else{
	linha[i].style.color="white"
}
}

let card = document.getElementById("card")
card.innerHTML="<h3>Produto</h3> <p>Preço: R$ 100</p>";
