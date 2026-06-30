-- Vou criar duas tabelas com relação N para N: Pizzas e Ingredientes.
-- Uma pizza pode ter vários ingredientes diferentes,
-- E um ingrediente pode ser usado em várias pizzas diferentes.
-- Cada tabela terá no mínimo 10 registros.

DROP TABLE IF EXISTS public.pizza, public.ingredientes, public.pizza_ingredientes;

CREATE TABLE public.pizza(
	id_pizza SERIAL PRIMARY KEY,
	nome_pizza VARCHAR(90) NOT NULL,
	quantidade_pizza INT NOT NULL,
	quantidade_minima_pizza INT NOT NULL,
	quantidade_maxima_pizza INT NOT NULL
);

CREATE TABLE public.ingredientes(
	id_ingredientes SERIAL PRIMARY KEY,
	nomes_ingredientes VARCHAR(90) NOT NULL
);

CREATE TABLE public.pizza_ingredientes(
	id_pizza INT,
	id_ingredientes INT,
	PRIMARY KEY(id_pizza, id_ingredientes),
	FOREIGN KEY(id_pizza) REFERENCES public.pizza(id_pizza),
	FOREIGN KEY(id_ingredientes) REFERENCES public.ingredientes(id_ingredientes)
);

INSERT INTO public.pizza(nome_pizza, quantidade_pizza, quantidade_minima_pizza, quantidade_maxima_pizza)
VALUES  ('Pepperoni', 5, 3, 10),
		('Marguerita', 3, 2, 10),
		('Calabresa', 4, 3, 10),
		('Mussarela', 5, 3, 10),
		('Frango com Catupiry', 4, 3, 10),
		('Portuguesa', 6, 2, 10),
		('Quatro Queijos', 3, 3, 10),
		('Napolitana', 4, 3, 10),
		('Cogumelo', 5, 2, 10),
		('Abacaxi', 1, 1, 2);

INSERT INTO public.ingredientes(nomes_ingredientes)
VALUES  ('Molho, mussarela e rodelas de pepperoni levemente picante'),
		('Mussarela, rodelas de tomate fresco e manjericão'),
		('Molho, mussarela, linguiça de calabresa fatiada e cebola'),
		('Molho, mussarela, orégano'),
		('Frango desfiado, catupiry'),
		('Mussarela, presunto, ovo cozido, cebola, pimentão e azeitona'),
		('Mussarela, parmesão, provolone, catupiry'),
		('Molho, queijo parmesão ralado, tomate, anchova'),
		('Mussarela, champignon'),
		('Mussarela, abacaxi');

INSERT INTO public.pizza_ingredientes(id_pizza, id_ingredientes)
VALUES  (1, 1),
		(2, 2),
		(3, 3),
		(4, 4),
		(5, 5),
		(6, 6),
		(7, 7),
		(8, 8),
		(9, 9),
		(10, 10);