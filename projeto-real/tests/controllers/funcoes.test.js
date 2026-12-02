import { describe, it } from 'node:test'
import assert from 'node:assert'
import { calcularVetorNumeros } from '../../controllers/funcoes.js';

describe("Funções Controller", () => {
    // Teste 1
    it("Deve somar todo o vetor corretamente", () => {
        // preparar
        const vetor = [1, 2, 3, 4 ,5];
        const resultadoEsperado = 15;

        // execução
        const resultado = calcularVetorNumeros(vetor);

        // validação
        assert.strictEqual(resultado, resultadoEsperado)
    })
})