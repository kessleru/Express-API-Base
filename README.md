# 🧱 Express API Base

> Minha base pessoal para começar projetos web: clona, renomeia e constrói em cima.

Este repositório é de **uso pessoal**. Aqui eu deixo pronta toda a estrutura que uso nos meus projetos, com o que eu considero as melhores práticas de hoje. Conforme eu aprendo algo melhor, atualizo a base.

O **Express API Base** é um ponto de partida em **Express 5 + TypeScript** com as coisas chatas já resolvidas: validação, docs, logs, testes, segurança, Docker e CI. Assim, cada projeto novo começa daqui, sem repetir a mesma configuração toda vez.

## ✨ O que já vem pronto

| Área | Ferramenta |
| --- | --- |
| Servidor HTTP | [Express 5](https://expressjs.com/) |
| Linguagem | TypeScript, rodando com `tsx` em dev e compilado com `tsup` |
| Validação | [Zod](https://zod.dev/) — inclusive das variáveis de ambiente |
| Documentação da API | OpenAPI gerado a partir dos schemas Zod + Swagger UI |
| Segurança | Helmet, CORS e rate limit (`express-rate-limit`) |
| Logs | `pino` + `pino-http` (com `pino-pretty` em dev) |
| Testes | Vitest + Supertest, com cobertura |
| Lint e formatação | [Biome](https://biomejs.dev/) |
| Deploy | Dockerfile multi-stage |
| Automação | GitHub Actions (CI) e Renovate (atualização de dependências) |

## 🚀 Começando

Requisitos: **Node.js 23** e **pnpm 10** (versões em `.tool-versions`).

```bash
git clone https://github.com/kessleru/JWT-Express-Mongo.git meu-projeto
cd meu-projeto
pnpm install
cp .env.template .env
pnpm start:dev
```

A API sobe em `http://localhost:8080` e a documentação interativa fica na raiz (`/`). O JSON do OpenAPI está em `/swagger.json`.

## 📜 Scripts

| Comando | O que faz |
| --- | --- |
| `pnpm start:dev` | Sobe o servidor em modo watch |
| `pnpm build` | Checa tipos e gera o build em `dist/` |
| `pnpm start:prod` | Roda o build (use `NODE_ENV="production"`) |
| `pnpm test` | Roda os testes |
| `pnpm test:cov` | Roda os testes com relatório de cobertura |
| `pnpm check` | Lint e formatação com Biome (corrige o que puder) |

## ⚙️ Variáveis de ambiente

Todas são validadas com Zod em `src/common/utils/envConfig.ts`: um valor inválido impede a aplicação de subir. Se a variável não existir, vale o padrão do código.

| Variável | No `.env.template` | Padrão no código | Descrição |
| --- | --- | --- | --- |
| `NODE_ENV` | `development` | `production` | `development`, `production` ou `test` |
| `PORT` | `8080` | `8080` | Porta do servidor |
| `HOST` | `localhost` | `localhost` | Host do servidor |
| `CORS_ORIGIN` | `http://localhost:8080` | `http://localhost:8080` | Origem permitida no CORS |
| `COMMON_RATE_LIMIT_WINDOW_MS` | `1000` | `1000` | Janela do rate limit (ms) |
| `COMMON_RATE_LIMIT_MAX_REQUESTS` | `20` | `1000` | Máximo de requisições por janela, por IP |

## 📁 Estrutura

O código é organizado **por feature**: cada recurso da API mora na sua própria pasta, com rota, controller, service, repositório e testes juntos.

```text
src/
├── api/                  # Features da API
│   ├── healthCheck/      # GET /health-check
│   └── user/             # Exemplo completo de CRUD
│       ├── __tests__/
│       ├── userController.ts   # Recebe a requisição e responde
│       ├── userModel.ts        # Schemas Zod e tipos
│       ├── userRepository.ts   # Acesso aos dados
│       ├── userRouter.ts       # Rotas + registro no OpenAPI
│       └── userService.ts      # Regras de negócio
├── api-docs/             # Geração do OpenAPI e Swagger UI
├── common/
│   ├── middleware/       # Error handler, rate limiter, request logger
│   ├── models/           # ServiceResponse (formato padrão de resposta)
│   └── utils/            # Env, validação, logger, helpers HTTP
├── index.ts              # Inicialização e graceful shutdown
└── server.ts             # Montagem do app Express
```

## 🧩 Criando um novo projeto a partir do Express API Base

1. Clone o repositório com o nome do novo projeto.
2. Troque `name`, `description` e `repository` no `package.json`, e o `title` em `src/api-docs/openAPIDocumentGenerator.ts`.
3. Use `src/api/user/` como modelo para as suas features: copie a pasta, renomeie e registre o router em `src/server.ts` e o registry em `openAPIDocumentGenerator.ts`.
4. Apague o que não for usar (inclusive a feature `user`, se for só exemplo).

## 🐳 Docker

```bash
docker build -t express-api-base .
docker run -p 8080:8080 --env-file .env express-api-base
```

## 🙏 Créditos

Baseado no [express-typescript](https://github.com/edwinhern/express-typescript), de Edwin Hernandez, sob licença MIT.

## 📄 Licença

[MIT](LICENSE)
