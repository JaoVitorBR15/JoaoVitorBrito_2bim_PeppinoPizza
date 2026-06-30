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

        // Se for "pepperoni"
        else if (mensagemRecebida === "pepperoni") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Molho, mussarela e rodelas de pepperoni levemente picante"
            });
        }

        // Se for "marguerita"
        else if (mensagemRecebida === "marguerita") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mussarela, rodelas de tomate fresco e manjericão"
            });
        }

        // Se for "calabresa"
        else if (mensagemRecebida === "calabresa") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Molho, mussarela, linguiça de calabresa fatiada e cebola"
            });
        }

        // Se for "mussarela"
        else if (mensagemRecebida === "mussarela") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Molho, mussarela, orégano"
            });
        }

        // Se for "frango com catupiry"
        else if (mensagemRecebida === "frango com catupiry") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Frango desfiado, catupiry"
            });
        }

        // Se for "portuguesa"
        else if (mensagemRecebida === "portuguesa") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mussarela, presunto, ovo cozido, cebola, pimentão e azeitona"
            });
        }

        // Se for "quatro queijos"
        else if (mensagemRecebida === "quatro queijos") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mussarela, parmesão, provolone, catupiry"
            });
        }

        // Se for "napolitana"
        else if (mensagemRecebida === "napolitana") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Molho, queijo parmesão ralado, tomate, anchova"
            });
        }

        // Se for "cogumelo"
        else if (mensagemRecebida === "cogumelo") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mussarela, champignon"
            });
        }

        // Se for "abacaxi"
        else if (mensagemRecebida === "abacaxi") {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mussarela, abacaxi"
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

        // Qualquer outra palavra
        else {
            return res.status(200).json({
                status: "sucesso",
                mensagem: "Mensagem não entendida"
            });
        }

    } catch (error) {
        console.error('Erro ao processar mensagem:', error);
        res.status(500).json({ status: "erro", mensagem: 'Erro interno' });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidorina atenta na porta ${port}`);
    console.log(`Rota disponível:`);
    console.log(`  POST http://localhost:${port}/api/mensagens - Enviar Bilhetes`);
    console.log(`\nMensagens disponíveis (possíveis)`);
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
});