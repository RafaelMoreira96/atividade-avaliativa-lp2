export function calcularVetorNumeros(vetor) {
    return vetor.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)
}

export function calcularMedia(vetor) {
    const soma = calcularVetorNumeros(vetor)
    return soma / vetor.length
}

export function imprimirVetor(vetor) {
    vetor.forEach(element => {
        console.log(element);
    });
}

export function imprimirVariavel(variavel) {
    console.log(variavel)
}