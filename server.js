const express = require('express');
const os = require('os');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// Configuração do pool de conexão com PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

// Middleware para parsear JSON
app.use(express.json());

// Middleware CORS (Verificação de origem da Servidorina)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Rota Única: Enviar e Receber Mensagens (POST)
app.post('/api/mensagens', async (req, res) => {
    try {
        const mensagemRecebida = req.body.mensagem;

        if (!mensagemRecebida) {
            return res.status(400).json({ status: "erro", mensagem: "Bilhete vazio!" });
        }

        const agora = new Date();
        const dataHora = `${agora.toLocaleDateString('pt-BR')} ${agora.toLocaleTimeString('pt-BR')}`;
        console.log(`Bilhete recebido do Cliente: ${mensagemRecebida} - ${dataHora}`);

        // Se for "gustavo"
        if (mensagemRecebida === "gustavo") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Olá, em que posso ser útil?"
            });
        }

        // Se for "situacao" - consulta o estoque e retorna o que precisa ser reposto
        else if (mensagemRecebida === "situacao") {
            try {
                // Consulta o banco de dados
                const query = 'SELECT * FROM public.pizza';
                const result = await pool.query(query);

                // Aplica a regra de negócio (calcula o que precisa ser reposto)
                let reposicao = {};

                result.rows.forEach(pizza => {
                    if (pizza.quantidade_pizza < pizza.quantidade_minima_pizza) {
                        const quantidadeParaPedir = pizza.quantidade_maxima_pizza - pizza.quantidade_pizza;

                        // Formata o nome para minúsculo
                        let nomeFormatado = pizza.nome_pizza.toLowerCase();

                        reposicao[nomeFormatado] = quantidadeParaPedir;
                    }
                });

                // Prepara uma mensagem amigável para mostrar no frontend
                let mensagemResposta = "";
                const itens = Object.entries(reposicao);

                if (itens.length === 0) {
                    mensagemResposta = "Tudo ok! Nenhum item precisa ser reposto no momento.";
                } else {
                    mensagemResposta = "Precisamos repor:\n";
                    itens.forEach(([item, quantidade]) => {
                        mensagemResposta += `- ${item}: ${quantidade} unidades\n`;
                    });
                }

                return res.status(200).json({
                    status: "sucesso",
                    mensagem: mensagemResposta,
                    dados_reposicao: reposicao  // Dados estruturados caso queira usar
                });

            } catch (dbError) {
                console.error('Erro no banco de dados:', dbError);
                return res.status(500).json({
                    status: "erro",
                    mensagem: 'Erro ao consultar situação do estoque'
                });
            }
        }

        //


        // Se for algum sabor de pizza
        else {


            // if (mensagemRecebida === "pepperoni" || mensagemRecebida === "marguerita" || mensagemRecebida === "calabresa" || mensagemRecebida === "mussarela" || mensagemRecebida === "frango com catupiry" || mensagemRecebida === "portuguesa" || mensagemRecebida === "quatro queijos" || mensagemRecebida === "napolitana" || mensagemRecebida === "cogumelo" || mensagemRecebida === "abacaxi") {

            const query = 'SELECT I.nomes_ingredientes FROM public.pizza P, public.ingredientes I, public.pizza_ingredientes PI WHERE PI.id_pizza = P.id_pizza AND   PI.id_ingredientes = I.id_ingredientes AND   P.nome_pizza = $1';

            console.log(`Consulta SQL: ${query} - Parâmetro: ${mensagemRecebida}`);

            const result = await pool.query(query, [mensagemRecebida]);

            if (result.rows.length === 0) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: 'Sabor de pizza não encontrado'
                });
            }
            console.log(`Resultado da consulta: ${JSON.stringify(result.rows[0])}`); //só para conferir se o sql deu certo
            res.json({
                sucesso: true,
                nomes_ingredientes: result.rows[0] //mudei aqui, estava errado o nome da variável.
            });
        }
    } catch (error) {
        console.error('Erro ao processar mensagem:', error);
        res.status(500).json({ status: "erro", mensagem: 'Erro interno' });
    }
})

app.listen(port, '0.0.0.0', () => {
    console.log(`Gustavo atento na porta ${port}`);
    console.log(`Rota disponível:`);
    console.log(`  POST http://localhost:${port}/api/mensagens - Enviar Bilhetes`);
    console.log(`Mensagens disponíveis (possíveis)`);
    console.log(`  "gustavo" -> Resposta de saudação`);
    console.log(`  "situacao" -> Consulta de reposição de estoque`);
    console.log(`  "pepperoni" -> Descrição da pizza Pepperoni`);
    console.log(`  "marguerita" -> Descrição da pizza Marguerita`);
    console.log(`  "calabresa" -> Descrição da pizza Calabresa`);
    console.log(`  "mussarela" -> Descrição da pizza Mussarela`);
    console.log(`  "frango com catupiry" -> Descrição da pizza Frango com Catupiry`);
    console.log(`  "portuguesa" -> Descrição da pizza Portuguesa`);
    console.log(`  "quatro queijos" -> Descrição da pizza Quatro Queijos`);
    console.log(`  "napolitana" -> Descrição da pizza Napolitana`);
    console.log(`  "cogumelo" -> Descrição da pizza Cogumelo`);
    console.log(`  "abacaxi" -> Descrição da pizza Abacaxi`);
    console.log(`  (outras)   -> Mensagem não entendida`);
})
