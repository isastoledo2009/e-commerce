// Pega o arquivo produtos.json
fetch("produtos.json")
  .then(resposta => resposta.json())
  .then(lista => {
    // Pega a div onde vai aparecer
    let div = document.getElementById("produtos");

    // Para cada item da lista cria um "bloco"
    lista.forEach(produto => {
      div.innerHTML += `
        ${produto.image}
        <h2>${produto.name}</h2>
        <p>${produto.descricao}</p>
        <strong>${produto.price}</strong>
         <br>
          <button onclick="comprar('${produto.name}')">Comprar</button>
          <hr>
        </div>
      `;
    });
  });
function comprar(nomeProduto) {
  alert("Você comprou: " + nomeProduto);
}
console.log(produto)