//Tudo é Objeto
//tudo em js é objeto, porque se eu colocar um ponto, consigo acessar as propriedades e metodos
const menu = {
    seletor: '.principal',
};

console.log(menu.seletor.toUpperCase());


//Arrow Function -> vai ser muito utilizado em react
//essa é uma forma de criar função
const upperName = (name) =>{
    return name.toUpperCase();
};

console.log(upperName('mônica'));

//tem como criar função com expressão
//expressão é algo que eu vou atribuir a uma variavel
const lowerName = function(profissao){
    return profissao.toLowerCase();
};

console.log(lowerName('PROGRAMADORA'));

//sintaxe curta
const corFavorita = (cor) => cor.toUpperCase();

console.log(corFavorita('rosa'));


//Desestruturação
function handleTela({clientX, clientY}){//isso é uma forma de desestuturar tambem
    //const x = event.clientX;
    //const y = event.clientY;
    //const {clientX, clientY} = event;//eu uso a desestruturacao para não repetir a palavra 'event'

    console.log(clientX, clientY);
}

document.addEventListener('click', handleTela);

//eu posso desestruturar arrays tambem
const frutas = ['banana', 'uva', 'manga'];

const [fruta1, fruta2] = frutas;

console.log(fruta1);

//conceito de hook que ainda será visto no curso
const useQuadrado = [
    4,
    function(lado){
        return 4 * lado;
    }
];

const [lado, perimetro] = useQuadrado;//isso é uma desestruturacao

console.log(lado);
console.log(perimetro(10));


//Rest e Spread
//usando o operador rest, eu consigo passar os clientes dentro de uma array
function showList(empresa, ...clientes){//pega o restante dos itens e coloca dentro de uma array, clientes
    clientes.forEach((cliente)=>{
        console.log(cliente, empresa);
    });
};

console.log(showList('Google', 'Mônica', 'Nathalia'));

//o spread seria para espalhar os itens de um array
const numeros = [10, 5, 20];
const maior = Math.max(...numeros);//passa um numero de cada vez como argumento de uma função, quando uso spread

console.log(maior);

//eu posso usar tambem quando eu quero somar numeros de um array com outro array
const numeros2 = [90, ...numeros, 24, 30, 26, 4];

console.log(numeros2);

//eu posso usar em objeto tambem, quando quero adicionar algo, sem modificar o array original
const carro = {
    cor: 'Azul',
    portas: 4,
};

const carroAno = {...carro, modelo: 'Honda'};

console.log(carroAno);