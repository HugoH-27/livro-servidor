const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const livros = await obterLivros();
        res.json(livros);
    } catch (e) {
        res.json({ ok: false });
    }
});

router.post('/', async (req, res) => {
    try {
        await incluir(req.body);
        res.json({ ok: true });
    } catch (e) {
        res.json({ ok: false });
    }
});

router.delete('/:codigo', async (req, res) => {
    try {
        await excluir(req.params.codigo);
        res.json({ ok: true });
    } catch (e) {
        res.json({ ok: false });
    }
});

module.exports = router;