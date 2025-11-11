# Market Sentiment Analyzer

Este é um aplicativo full-stack que analisa o sentimento de notícias financeiras para prever a tendência do mercado. A aplicação utiliza inteligência artificial para processar o texto da notícia e fornecer uma análise de sentimento (positivo, negativo ou neutro) e uma previsão de mercado (bom ou ruim).

## Features

-   Análise de sentimento de notícias financeiras em português.
-   Previsão de tendência de mercado com base no sentimento da notícia.
-   Histórico de análises realizadas pelo usuário.
-   Interface de usuário moderna e responsiva.

## Tecnologias Utilizadas

-   **Frontend:** React, TypeScript, Vite, Tailwind CSS
-   **Backend:** Node.js, Express, tRPC
-   **Banco de Dados:** Drizzle ORM com MySQL
-   **Autenticação:** JWT (JSON Web Tokens)

## Começando

Siga as instruções abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

-   Node.js (v18 ou superior)
-   pnpm (ou npm/yarn)
-   Um servidor de banco de dados MySQL

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/seu-usuario/market-sentiment-analyzer.git
    cd market-sentiment-analyzer
    ```

2.  Instale as dependências:
    ```bash
    pnpm install
    ```

3.  Configure as variáveis de ambiente. Crie um arquivo `.env` na raiz do projeto e adicione as seguintes variáveis:
    ```
    DATABASE_URL="mysql://usuario:senha@host:porta/database"
    JWT_SECRET="seu-segredo-jwt"
    ```

### Executando a Aplicação

Para iniciar o servidor de desenvolvimento, execute:

```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Estrutura do Projeto

```
/client         # Código do frontend (React)
/drizzle        # Arquivos de migração do Drizzle
/server         # Código do backend (Node.js/Express)
/shared         # Tipos e constantes compartilhados
```

## Deploy

Para fazer o deploy da aplicação, você pode utilizar serviços como Vercel, Netlify ou Heroku. O processo geralmente envolve:

1.  Conectar seu repositório do GitHub ao serviço de hospedagem.
2.  Configurar as variáveis de ambiente no painel do serviço.
3.  Configurar o comando de build (`pnpm build`) e o diretório de saída (`dist/public`).

## Licença

Este projeto está licenciado sob a Licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
