Olá professor. Este é o meu trabalho do segundo bimestre de Desenvolvimento Web. O tema que eu escolhi foi de entrega de pizzas,
baseado no jogo de video-game "Pizza Tower".

Personagens:

Peppino Spaghetti: O dono da pizzaria. Um italiano gordo, calvo, de meia-idade com sérios problemas de raiva e ansiedade
que é surpreendente forte e rápido. Tudo que ele quer é que sua pizzaria faça sucesso e fará de tudo por ela, até mesmo
destruir torres malignas ou espancar qualquer um que ouse ameaçar seu estabelecimento. Ele começou recentemente a criar
o seu próprio website, do qual os clientes podem acessar e pedir facilmente.

Gustavo: Funcionário da Peppino's Pizza. Um homem baixo de cabelos castanhos gentil e amigável. Ele é o melhor amigo de
Peppino e trabalha na pizzaria a muito tempo, sendo praticamente seu sócio. Ele é bem esforçado e fará de tudo para ajudar
Peppino a crescer em sua carreira. Ele também possui um Rato Idiota de estimação chamado Brick que o acompanha em todo lugar
que vai, só não conta pro inspetor de saúde!
(NOTA: "Rato Idiota" é o nome de uma espécie de rato que existe no universo de Pizza Tower. Eles são grandes, gordos, geralmente
vesgos e não possuem muita inteligência, apesar de serem bem fofos)

Noise: O encrenqueiro. Um astro do ramo do entretenimento que usa uma fantasia amarela com uma capa laranja. Ele é o rival de
Peppino e gosta de causar problemas para todo lugar que vai, fazendo muito... barulho (entendeu?). E explosões. Principalmente
explosões. Ele nem gosta tanto de pizza, prefere doces, mas mesmo assim, uma hora ou outra, ele aparece no caminho dos deliveries
de Peppino só para atrapalhar sua vida, típico vilão de desenho animado.



Eu fiz com base no projeto da chapeuzinho vermelho, fazendo algumas modificações, mas basicamente,
o processo é o mesmo: O usuário clica em um botão no HTML. O JavaScript usa fetch para chamar uma rota do Server.js.
O servidor faz um SELECT no PostgreSQL, transforma o resultado em JSON e envia de volta para o navegador, que mostra os dados na página.

Os possíveis comandos são: gustavo (Manda um simples oi para o Gustavo);
                           situacao (Mostra se precisa repor alguma pizza);
                           pepperoni (Mostra os ingredientes da pizza de Pepperoni);
                           marguerita (Ingredientes da pizza de Marguerita);
                           calabresa (Ingredientes da pizza de Calabresa);
                           mussarela (Ingredientes da pizza de Mussarela);
                           frango com catupiry (Ingredientes da pizza de Frango com Catupiry);
                           portuguesa (Ingredientes da pizza de Portuguesa);
                           quatro queijos (Ingredientes da pizza de Quatro Queijos);
                           napolitana (Ingredientes da pizza de Napolitana);
                           cogumelo (Ingredientes da pizza de Cogumelo);
                           abacaxi (Ingredientes da pizza de Abacaxi).
