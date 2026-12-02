import { describe, it } from 'node:test';
import assert from 'node:assert';
import { imprimirVariavel, soma } from '../../controllers/funcoes.js';

describe('Funções', () => {
    it('Deve somar dois números corretamente', () => {
        const resultado = soma(2, 3);

        assert.strictEqual(resultado, 5);
    });

    it('Deve imprimir a variável no console', (t) => {
        // preparar
        const valor = 'Olá, mundo!';
        const logMock = t.mock.method(console, 'log', () => {});

        // execução
        imprimirVariavel(valor);

        // validação
        assert.strictEqual(logMock.mock.callCount(), 1);
        assert.deepStrictEqual(logMock.mock.calls[0].arguments, [valor]);
    });
});
