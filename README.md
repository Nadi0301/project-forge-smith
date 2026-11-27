# Forge Smith

API REST desenvolvida em **Node.js**, **TypeScript** e **MySQL** para gerenciamento de itens, usuários e pedidos de uma loja temática de forja.

## Sobre o Projeto

O **Forge Smith** estrutura uma aplicação back-end com arquitetura em camadas (rotas, controladores, serviços e acesso a dados), tipagem estática em TypeScript, persistência relacional em banco SQL e autenticação de usuários.

### Principais Recursos Implementados

- **Gerenciamento de Itens**: Cadastro e listagem de produtos com validações de entrada.
- **Usuários e Autenticação**: Criação de contas, login com geração de token JWT e proteção de rotas.
- **Pedidos e Relacionamentos**: Listagem e criação de pedidos vinculados a usuários e itens no banco relacional.
- **Validações e Tipagem**: Schemas/middlewares de validação e tipagem forte com **TypeScript**.

## Tecnologias Utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **MySQL**
- **JWT (JSON Web Token)**
- **ESLint**

## Como Executar Localmente

1. Clone este repositório:
   ``bash
   git clone [https://github.com/Nadi0301/project-forge-smith.git](https://github.com/Nadi0301/project-forge-smith.git)
   ``

2. Acesse a pasta do projeto:
   ``bash
   cd project-forge-smith
   ``

3. Instale as dependências:
   ``bash
   npm install
   ``

4. Configure as variáveis de ambiente e inicie a aplicação conforme os scripts do package.json.

---

Desenvolvido por **Nadijane Souza** — [GitHub](https://github.com/Nadi0301)
