# 💰 Pé de Meia - Gestão Financeira Pessoal

Sistema completo de gestão financeira pessoal desenvolvido com .NET 10 e Angular 20, permitindo controle total de receitas, despesas, metas de economia e dinheiro guardado.

## 📋 Sobre o Projeto

Pé de Meia é uma aplicação web moderna e intuitiva para gerenciamento de finanças pessoais. Com ela você pode:

- 📊 Visualizar dashboard com resumo financeiro mensal
- 💵 Registrar receitas e despesas com categorias personalizáveis
- 🎯 Criar e acompanhar metas de economia anuais
- 🏦 Guardar dinheiro e acompanhar o progresso
- 📈 Visualizar gráficos e relatórios financeiros
- 📤 Exportar dados para Excel
- 🌓 Alternar entre tema claro e escuro
- 🔒 Sistema de autenticação seguro com JWT
- ⏱️ Sessão com timeout de inatividade (20 minutos)

## 🛠️ Tecnologias Utilizadas

### Backend
- .NET 10
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Dapper (para queries otimizadas)
- ASP.NET Core Identity (autenticação)
- JWT Bearer Authentication

### Frontend
- Angular 20
- TypeScript
- SCSS
- Chart.js (gráficos)
- RxJS
- XLSX (exportação para Excel)

## 📁 Estrutura do Projeto

```
PeDeMeia/
├── Backend/
│   └── PeDeMeia.API/
│       ├── Controllers/      # Endpoints da API
│       ├── Services/         # Lógica de negócio
│       ├── Repositories/     # Acesso a dados
│       ├── Models/           # Entidades do banco
│       ├── DTOs/             # Data Transfer Objects
│       ├── Interfaces/       # Contratos de serviços
│       ├── Data/             # Contexto do banco
│       └── Migrations/       # Migrações do EF Core
│
└── Frontend/
    └── src/
        └── app/
            ├── components/   # Componentes Angular
            ├── services/     # Serviços HTTP
            ├── guards/       # Guards de rota
            ├── interceptors/ # Interceptors HTTP
            └── models/       # Interfaces TypeScript
```

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js 18+](https://nodejs.org/)
- [Angular CLI 20](https://angular.io/cli)

### 1. Clone o Repositório

```bash
git clone https://github.com/seu-usuario/pedemeia.git
cd pedemeia
```

### 2. Configurar o Backend

```bash
# Navegar para a pasta do backend
cd Backend/PeDeMeia.API

# Restaurar dependências
dotnet restore

# Aplicar migrações do banco de dados
dotnet ef database update

# Rodar o backend (porta 5160)
dotnet run
```

O backend estará disponível em: `http://localhost:5160`

### 3. Configurar o Frontend

```bash
# Em outro terminal, navegar para a pasta do frontend
cd Frontend

# Instalar dependências
npm install

# Rodar o frontend (porta 4200)
npm start
```

O frontend estará disponível em: `http://localhost:4200`

## 📖 Funcionalidades Detalhadas

### Dashboard
- Visualização de receitas, despesas e saldo do mês
- Card com total de dinheiro guardado
- Gráficos de receitas vs despesas
- Gráfico de progresso da meta anual
- Filtro por mês e ano
- Exportação de dados para Excel

### Transações
- Cadastro de receitas e despesas
- Categorias padrão (25 categorias)
- Criação de categorias personalizadas
- Tipo especial "Guardado" para dinheiro guardado
- Edição e exclusão de transações
- Visualização por data

### Metas
- Criação de metas anuais de economia
- Acompanhamento de progresso
- Visualização de metas ativas e concluídas
- Bloqueio de exclusão até o fim do ano

### Dinheiro Guardado
- Guardar dinheiro do saldo mensal
- Retirar dinheiro guardado
- Acumulação de valores de todos os meses
- Transações automáticas de guardado/resgate

### Perfil
- Edição de dados pessoais
- Alteração de senha
- Visualização de informações da conta

### Categorias
- 25 categorias padrão organizadas por tipo
- Criação de categorias personalizadas
- Edição de nome e ícone
- Exclusão de categorias não utilizadas

## 🔐 Autenticação e Segurança

- Sistema de registro e login
- Autenticação JWT
- Timeout de sessão por inatividade (20 minutos)
- Proteção de rotas com guards
- Interceptor HTTP para token automático
- Senhas criptografadas com ASP.NET Core Identity

## 🎨 Design

- Interface moderna e limpa
- Tema claro e escuro
- Design responsivo
- Cores sólidas (sem gradientes)
- Animações suaves
- Ícones emoji para categorias

## 📊 Banco de Dados

O projeto utiliza SQLite com as seguintes tabelas principais:

- **Usuarios** - Dados dos usuários
- **Transacoes** - Receitas e despesas
- **Metas** - Metas de economia
- **CategoriasPersonalizadas** - Categorias criadas pelo usuário

## 🏗️ Arquitetura

O backend segue os princípios:
- **Clean Architecture**
- **Repository Pattern**
- **Service Layer Pattern**
- **Dependency Injection**
- **SOLID Principles**

## 📝 Padrões de Código

- Nomes em português (tabelas, campos, variáveis)
- Formato de data: DD/MM/YYYY
- Formato de moeda: R$ 1.000,00
- Código limpo e bem documentado

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request


## 👨‍💻 Autor

Desenvolvido por Matheus de Paula Pohlmann

## 📞 Contato

Para dúvidas ou sugestões, abra uma issue no GitHub.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!
