import { describe, it } from 'node:test'
import assert from 'node:assert'
import { imprimirVariavel, soma } from '../../controllers/funcoes.js';

describe('Funções', () => {
    it('Deve somar dois números corretamente', () => {
        const resultado = soma(2, 3);

        assert.equal(resultado, 5);
    });
})

describe('imprimirVariavel', () => {
    it('envia a variável para o console', () => {
        const valoresImpressos = [];
        const consoleOriginal = console.log;

        console.log = (valor) => valoresImpressos.push(valor);
        try {
            imprimirVariavel('Olá');
        } finally {
            console.log = consoleOriginal;
        }

        assert.deepEqual(valoresImpressos, ['Olá']);
    });
});