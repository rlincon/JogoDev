import { ModuleUnit, ExerciseType } from "./types";

export const CURRICULUM: ModuleUnit[] = [
  {
    id: "unit-1",
    title: "Unidade 1: Sintaxe JavaScript & Lógica Principal",
    colorClass: "bg-emerald-500 shadow-emerald-500/30 text-white hover:bg-emerald-600",
    lessons: [
      {
        id: "l1-variables",
        title: "Variáveis e Instruções de Fluxo",
        subtitle: "Aprenda a diferença entre let e const e crie condições no servidor",
        description: "Introdução à memória temporária e tomada de decisões lógica no backend.",
        xpReward: 25,
        exercises: [
          {
            id: "u1-e1",
            type: ExerciseType.QUIZ,
            title: "Qual variável escolher?",
            instruction: "No desenvolvimento backend de alto desempenho, preferimos a imutabilidade por padrão para evitar bugs em conexões concorrentes. Qual palavra-chave você deve usar para declarar uma variável cujo valor NUNCA deve ser alterado?",
            quizOptions: [
              "const",
              "let",
              "var",
              "mutable"
            ],
            correctOptionIndex: 0
          },
          {
            id: "u1-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Verificação de Porta",
            instruction: "Complete o código para verificar se uma porta do servidor é válida (menor que 65535 e maior que 1024).",
            blankedText: "const port = 3000;\nif (port > 1024 __ port < 65535) {\n  console.log('Porta de rede __');\n} else {\n  console.log('Porta de rede inválida');\n}",
            blankOptions: ["&&", "||", "válida", "bloqueada"],
            correctBlanks: ["&&", "válida"]
          },
          {
            id: "u1-e3",
            type: ExerciseType.CODE_ORDER,
            title: "Organize as Linhas",
            instruction: "Ordene as linhas de código abaixo para fabricar uma função válida que calcula o hash simples de uma senha concatenando uma string salt de segurança.",
            unorderedLines: [
              "const salt = '#devy_secure_salt';",
              "function hashPassword(password) {",
              "  return password + salt;",
              "}",
              "console.log(hashPassword('12345'));"
            ],
            correctLinesOrder: [
              "const salt = '#devy_secure_salt';",
              "function hashPassword(password) {",
              "  return password + salt;",
              "}",
              "console.log(hashPassword('12345'));"
            ]
          },
          {
            id: "u1-e4",
            type: ExerciseType.CONSOLE_SANDBOX,
            title: "Desafio Sandbox IA: Cálculo de Imposto do Usuário",
            instruction: "Escreva uma função chamada 'calcularTaxaServidor' que recebe o valor do plano cobrado do cliente. Se o plano for maior que 100, a taxa é de 10%. Caso contrário, a taxa é de 5%. Retorne o valor final da taxa cobrada.",
            problemDescription: "Crie a função calcularTaxaServidor(plano) que retorne 10% do valor se plano > 100, ou 5% se plano <= 100. Depois, faça um console.log do resultado de calcularTaxaServidor(120) que deve retornar 12.",
            initialCode: "function calcularTaxaServidor(plano) {\n  // Digite seu código aqui\n  \n}\n\nconsole.log(calcularTaxaServidor(120));",
            expectedOutputs: ["12"]
          }
        ]
      },
      {
        id: "l2-functions",
        title: "Arrow Functions e Modularização",
        subtitle: "Sintaxe moderna e encapsulamento de lógica de rotas",
        description: "As Arrow Functions são extensivamente usadas em callbacks de frameworks como Express.",
        xpReward: 30,
        exercises: [
          {
            id: "u1-l2-e1",
            type: ExerciseType.QUIZ,
            title: "Estruturas Compactas",
            instruction: "Qual das opções abaixo representa uma Arrow Function de retorno imediato que multiplica um ID de usuário por 10 e é perfeitamente válida?",
            quizOptions: [
              "const processId = id => id * 10;",
              "function processId(id) { id * 10; }",
              "const processId = (id) => { id * 10 }",
              "const processId = => id * 10;"
            ],
            correctOptionIndex: 0
          },
          {
            id: "u1-l2-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Modularização Básica",
            instruction: "Complete os espaços para exportar uma função sum que será usada em outro arquivo do projeto Node.js moderno, utilizando sintaxe ES Modules.",
            blankedText: "const sum = (a, b) => a + b;\n\n__ default __;",
            blankOptions: ["export", "import", "sum", "const"],
            correctBlanks: ["export", "sum"]
          },
          {
            id: "u1-l2-e3",
            type: ExerciseType.FILL_BLANKS,
            title: "Codificação Básica",
            instruction: "Complete os espaços para ajustar a função IF que trará resultado de Bom dia ou Boa Noite",
            blankedText: "\n\n__ (hora < 12) { console.log(Bom dia!);}__ (hora < 18) { console.log(Boa tarde!);",
            blankOptions: ["if", "import", "sum", "else if"],
            correctBlanks: ["if", "else if"]
          }
        ]
      }
    ]
  },
  {
    id: "unit-2",
    title: "Unidade 2: Programação Funcional & Manipulação de Dados",
    colorClass: "bg-blue-500 shadow-blue-500/30 text-white hover:bg-blue-600",
    lessons: [
      {
        id: "l3-arrays",
        title: "Operações Funcionais com Arrays",
        subtitle: "Map, Filter e Reduce para processar respostas do banco de dados",
        description: "Descubra como tratar coleções de dados sem alterar o estado original, um pilar fundamental no backend.",
        xpReward: 35,
        exercises: [
          {
            id: "u2-e1",
            type: ExerciseType.QUIZ,
            title: "Filtrando Usuários Ativos",
            instruction: "Imagine que você possui uma lista de usuários retornadas do banco de dados e precisa apenas dos usuários marcados como 'ativos'. Qual método imutável de Array você usará para extrair estes registros?",
            quizOptions: [
              "Array.prototype.filter()",
              "Array.prototype.map()",
              "Array.prototype.push()",
              "Array.prototype.reduce()"
            ],
            correctOptionIndex: 0
          },
          {
            id: "u2-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Tratamento de Dados de Transação",
            instruction: "Complete o laço de processamento para calcular o valor total de uma lista de compras de clientes usando o método reduce.",
            blankedText: "const transactions = [150, 400, 250];\nconst total = transactions.__((acc, current) => acc __ current, 0);\nconsole.log(total); // Esperado: 800",
            blankOptions: ["reduce", "map", "+", "-"],
            correctBlanks: ["reduce", "+"]
          },
          {
            id: "u2-e3",
            type: ExerciseType.CONSOLE_SANDBOX,
            title: "Desafio Sandbox IA: Formatação de Logs de Nomes",
            instruction: "Você recebeu uma lista de objetos representando usuários e deve retornar um novo array contendo apenas os emails de usuários com idade maior ou igual a 18 anos.",
            problemDescription: "A partir de um array contendo [{name: 'Lucas', age: 20, email: 'lucas@mail.com'}, {name: 'Sofia', age: 16, email: 'sofia@mail.com'}], filtre quem tem idade >= 18 e use o método .map para retornar apenas os respectivos emails como strings.",
            initialCode: "const dbUsers = [\n  { name: 'Lucas', age: 20, email: 'lucas@mail.com' },\n  { name: 'Sofia', age: 16, email: 'sofia@mail.com' }\n];\n\nfunction extrairEmailsMaioresDeIdade(users) {\n  // Filtre e retorne os emails de quem tem >= 18 anos\n  \n}\n\nconsole.log(extrairEmailsMaioresDeIdade(dbUsers));",
            expectedOutputs: ["lucas@mail.com"]
          }
        ]
      }
    ]
  },
  {
    id: "unit-3",
    title: "Unidade 3: Coração do Node.js & Módulos Nativos",
    colorClass: "bg-purple-600 shadow-purple-600/30 text-white hover:bg-purple-700",
    lessons: [
      {
        id: "l4-fs",
        title: "Leitura de Arquivos com fs",
        subtitle: "Gerenciamento do File System no servidor com e sem métodos assíncronos",
        description: "Aprenda a lidar com arquivos locais de log, arquivos CSV e persistência em formato JSON.",
        xpReward: 40,
        exercises: [
          {
            id: "u3-e1",
            type: ExerciseType.QUIZ,
            title: "Por que usar métodos Assíncronos?",
            instruction: "Qual é o principal problema em usar métodos síncronos (como 'fs.readFileSync') por padrão em um servidor de produção com milhares de usuários acessando ao mesmo tempo?",
            quizOptions: [
              "Eles bloqueiam a Event Loop do Node.js, fazendo com que outras requisições tenham que esperar e travem o servidor.",
              "Eles consomem mais disco rígido físico desnecessariamente.",
              "Métodos síncronos não são compatíveis com bancos de dados relacionais.",
              "Sintaticamente não é possível ler dados em formato JSON usando Sincronicidade."
            ],
            correctOptionIndex: 0
          },
          {
            id: "u3-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Trabalhando com Promessas do fs",
            instruction: "Complete a importação do módulo de File System do Node.js que fornece suporte a Promises.",
            blankedText: "import fs from 'node:fs/__';\n\nawait fs.writeFile('logs.txt', 'Erro no servidor às 12:00');",
            blankOptions: ["promises", "sync", "callback", "path"],
            correctBlanks: ["promises"]
          }
        ]
      }
    ]
  },
  {
    id: "unit-4",
    title: "Unidade 4: O Protocolo HTTP & Servidores com Express",
    colorClass: "bg-amber-500 shadow-amber-500/30 text-white hover:bg-amber-600",
    lessons: [
      {
        id: "l5-express",
        title: "Criando sua Primeira API Express",
        subtitle: "Defina verbos GET/POST, portas de escuta e status codes",
        description: "Express é o micro-framework mais famoso do ecossistema Node.js. Aprenda a preparar rotas de forma escalável.",
        xpReward: 45,
        exercises: [
          {
            id: "u4-e1",
            type: ExerciseType.QUIZ,
            title: "Escolha do Método HTTP Correto",
            instruction: "Qual verbo/método HTTP é o mais recomendado semântica e tecnicamente se você deseja CADASTRAR um novo produto no banco de dados do seu e-commerce?",
            quizOptions: [
              "POST",
              "GET",
              "PATCH",
              "DELETE"
            ],
            correctOptionIndex: 0
          },
          {
            id: "u4-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Construindo uma Rota de Login",
            instruction: "Complete o esqueletinho de rota POST Express no seu arquivo index.ts do backend.",
            blankedText: "import express from 'express';\nconst app = express();\n\napp.__('/login', (req, res) => {\n  const { email } = req.body;\n  res.status(__).json({ active: true, user: email });\n});",
            blankOptions: ["post", "get", "200", "500"],
            correctBlanks: ["post", "200"]
          },
          {
            id: "u4-e3",
            type: ExerciseType.CODE_ORDER,
            title: "Instaciação de Servidor Express",
            instruction: "Ordene os passos essenciais para levantar o servidor Express e habilitar o parser de solicitações JSON no corpo da requisição.",
            unorderedLines: [
              "import express from 'express';",
              "const app = express();",
              "app.use(express.json());",
              "app.listen(3000, () => console.log('Pronto!'));"
            ],
            correctLinesOrder: [
              "import express from 'express';",
              "const app = express();",
              "app.use(express.json());",
              "app.listen(3000, () => console.log('Pronto!'));"
            ]
          },
          {
            id: "u4-e4",
            type: ExerciseType.CONSOLE_SANDBOX,
            title: "Mágica de Rota: Simulador de Rotas Express",
            instruction: "Escreva uma rota Express fictícia usando uma função simples que simule um manipulador de requisição. Crie uma função chamada 'gerenciarResposta' que receba o objeto de requisição (com query params contendo 'usuario=Lucas') e o objeto de resposta. Envie um JSON resposta com a mensagem 'Seja bem vindo Lucas!'. Elabore utilizando req.query.",
            problemDescription: "Crie uma função gerenciarResposta(req, res) onde ela extrai 'usuario' de req.query (req.query.usuario) e chama res.json({ mensagem: 'Seja bem vindo ' + usuario + '!' }). Simule executando com req = { query: { usuario: 'Lucas' } } e res = { json: (obj) => console.log(JSON.stringify(obj)) }.",
            initialCode: "function gerenciarResposta(req, res) {\n  const usuario = req.query.usuario;\n  res.json({ mensagem: 'Seja bem vindo ' + usuario + '!' });\n}\n\n// Execução simulada\nconst reqTest = { query: { usuario: 'Lucas' } };\nconst resTest = {\n  json: (objeto) => console.log(objeto.mensagem)\n};\n\ngerenciarResposta(reqTest, resTest);",
            expectedOutputs: ["Seja bem vindo Lucas!"]
          }
        ]
      }
    ]
  },
  {
    id: "unit-5",
    title: "Unidade 5: Banco de Dados Relacionais & SQL",
    colorClass: "bg-indigo-600 shadow-indigo-600/30 text-white hover:bg-indigo-700",
    lessons: [
      {
        id: "l6-sql",
        title: "Queries de Consulta Bancária",
        subtitle: "Aprenda a extrair informações usando SQL nativo securizado",
        description: "Bancos relacionais (como PostgreSQL/MySQL) são o padrão da indústria. Use queries para alimentar o backend.",
        xpReward: 50,
        exercises: [
          {
            id: "u5-e1",
            type: ExerciseType.QUIZ,
            title: "Segurança de Dados: Injeção de SQL",
            instruction: "Como podemos evitar ataques graves de SQL Injection (Injeção de SQL) ao concatenar strings enviadas pelo usuário em rotas públicas?",
            quizOptions: [
              "Usando 'Parameterized Queries' (consultas preparadas parametrizadas), enviando valores de busca em arrays separados.",
              "Apenas escrevendo consultas em letras maiúsculas.",
              "Reiniciando o servidor a cada nova conexão de Express.",
              "Criptografando toda a pasta do PostgreSQL com senhas fracas."
            ],
            correctOptionIndex: 0
          },
          {
            id: "u5-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Escrevendo meu primeiro comando SQL",
            instruction: "Tópico central de backend! Selecione as palavras-chaves corretas para selecionar o nome e preco da tabela 'produtos' onde o estoque é igual a zero.",
            blankedText: "__ name, price __ products __ stock = 0;",
            blankOptions: ["SELECT", "FROM", "WHERE", "UPDATE"],
            correctBlanks: ["SELECT", "FROM", "WHERE"]
          },
          {
            id: "u5-e3",
            type: ExerciseType.CONSOLE_SANDBOX,
            title: "Desafio de Código IA: Prevenção de Injeção de SQL",
            instruction: "Escreva uma função clássica JS chamada 'inserirUsuarioComQuerySegura(nome, cargo)' que retorne um objeto representando uma query parametrizada do node-postgres (pg). A query parametrizada deve retornar um objeto com { text: string, values: list } substituindo valores por $1 e $2 para segurança contra injeção.",
            problemDescription: "Crie a função inserirUsuarioComQuerySegura(nome, cargo). Ela deve retornar um objeto no formato:\n{\n  text: 'INSERT INTO users (name, role) VALUES ($1, $2)',\n  values: [nome, cargo]\n}\nUtilize os parâmetros para preencher os 'values' e retorne-o.",
            initialCode: "function inserirUsuarioComQuerySegura(nome, cargo) {\n  return {\n    text: 'INSERT INTO users (name, role) VALUES ($1, $2)',\n    values: [nome, cargo]\n  };\n}\n\nconsole.log(inserirUsuarioComQuerySegura('Alice', 'Dev Backend').values[0]);",
            expectedOutputs: ["Alice"]
          }
        ]
      }
    ]
  },
  {
    id: "unit-6",
    title: "Unidade 6: O Elo Full-Stack & Frontend",
    colorClass: "bg-pink-600 shadow-pink-600/30 text-white hover:bg-pink-700",
    lessons: [
      {
        id: "l7-cors",
        title: "CORS e Conexões SPA",
        subtitle: "Habilite conexões do navegador e consuma rotas com Fetch API",
        description: "O frontend e o backend frequentemente residem em domínios diferentes. Resolva o erro de CORS para habilitar interatividade.",
        xpReward: 55,
        exercises: [
          {
            id: "u6-e1",
            type: ExerciseType.QUIZ,
            title: "O que significa a sigla CORS?",
            instruction: "Ao tentar conectar seu frontend React com seu Express backend local pela primeira vez, você é recebido com um erro vermelho no Console do navegador bloqueando a chamada HTTP. Isso ocorre devido ao mecanismo de segurança padrão dos browsers chamado CORS. O que significa CORS?",
            quizOptions: [
              "Cross-Origin Resource Sharing (Compartilhamento de Recursos de Origem Cruzada)",
              "Common Online Response Security (Segurança Comum de Respostas Online)",
              "Cascading Object Request Stream",
              "Client Only Redirect System"
            ],
            correctOptionIndex: 0
          },
          {
            id: "u6-e2",
            type: ExerciseType.FILL_BLANKS,
            title: "Consumindo Rotas com Fetch!",
            instruction: "Complete o script no lado do Frontend React para ler o cadastro de produtos da API em formato JSON.",
            blankedText: "fetch('https://api.empresa.com/produtos')\n  .then(response => response.__())\n  .then(data => {\n    console.log('Produtos carregados:', __);\n  });",
            blankOptions: ["json", "text", "data", "error"],
            correctBlanks: ["json", "data"]
          }
        ]
      }
    ]
  }
];
