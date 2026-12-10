//Module
import pacote from "./idade.js";

console.log(pacote.maiorIdade(17));

console.log(pacote.beberAlcool(20));


//Fetch
//forma que eu puxo as informações do servidor
const produtos = fetch('https://ranekapi.origamid.dev/json/api/produto');

produtos.then((response)=>{
    return response.json();
})
.then((body)=>{
    console.log(body);
});

//tem uma nova sintaxe para isso, que é o async e o await
async function fetchProdutos(url){
    const response = await fetch(url);//tudo o que for promessa, eu posso colocar um await na frente
    const json = await response.json();

    return json;
};

//console.log(fetchProdutos('https://thesimpsonsapi.com/api/characters/1'));

const personagens = fetchProdutos('https://thesimpsonsapi.com/api/characters/1');
console.log(personagens);


//Map e Filter
const precos = [
  'Crédito',
  'R$ 200',
  'R$ 400',
  'Contas Pagar',
  'R$ 300',
  'R$ 400',
  'Meus dados',
];

//posso usar o filter, que ele vai filtrar a array
const precosFiltro = precos.filter((preco) => {
    preco.includes('R$');//posso pedir para retornar somente o que for preço
});

console.log(precosFiltro);

//o map ele pega a array e retorna uma nova modificada com o que eu retornar
const precosNumeros = precosFiltro.map((preco)=>{
    Number(preco.replace('R$ ', ''));
});

console.log(precosNumeros);


//Expressões
const idade = 18;
const condicao = idade >= 18 ? 'maior' : 'menor';

console.log(condicao);

//expressão que será bem usada
const active = true;
const button = active && 'Botão está ativo';

console.log(button);
