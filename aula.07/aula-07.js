const lista = document.getElementById("list");

function adicionarItem() {
    //cria  um novo elemento de 'li (item de lista) 
    const novaLi = document.createElement('li');

    novaLi.textContent = 'novo item';
    //define o texto do novo item, este texto será exibido no navegador como conteúdo da nova 'li'

    lista.appendChild(novaLi);
    // adicionar o novo item (novaLi) como o ultimo filho do elemento 'lista', isso faz com que o item seja exibido corretamente dentro do UL (Lista).

    // o oppendChild acres

}

function removerItem() {

    const ultimoItem = lista.lastElementChild;
    // lasELementChild retorna o ultimo elemento diretamente contido em "lista " , que é o ultimo item da lista.

    // seleciona o ultoimo elemento filho dentro de "lista"e o armazena na variavel "ultimo Item."

    lista.removeChild(ultimoItem);
    // remova o ultimo item (ultimoItem) de dentro de "lista"
    // removeChild é um método que remove o elemento filho especificado.

}