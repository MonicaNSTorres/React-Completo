function maiorIdade(idade){
    if(idade >= 18){
        console.log('Maior de idade');
    }else{
        console.log('Menor de idade');
    }
};

function beberAlcool(idade){
    if(idade >= 18){
        console.log('Pode');
    }else{
        console.log('Não Pode');
    }
};

const pacote = {
    maiorIdade,
    beberAlcool,
};

export default pacote;