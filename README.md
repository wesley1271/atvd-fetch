# Formulário de Contato com Fetch (Frontend + PHP)

Este projeto foi desenvolvido como atividade acadêmica para praticar a **integração entre Frontend e Backend**, utilizando **JavaScript (Fetch API)** para enviar dados de um formulário para um servidor **PHP**.

O sistema realiza validação de dados no cliente (JavaScript) e também no servidor (PHP), simulando um fluxo básico de envio de mensagens de contato.

---

## Tecnologias utilizadas

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Fetch%20API-000000?style=for-the-badge&logo=javascript&logoColor=white">
  <img src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white">
</p>

---

## Funcionalidades

- Formulário de contato com os campos:
  - Nome
  - E-mail
  - Mensagem

- Validações no **Frontend**:
  - Campos obrigatórios
  - Nome com no mínimo 3 caracteres
  - Validação de e-mail com **Regex**
  - Feedback visual de erro

- Comunicação com backend utilizando **Fetch API (POST)**

- Validações no **Backend (PHP)**:
  - Verificação do método da requisição
  - Sanitização dos dados
  - Validação de e-mail com `filter_var`
  - Retorno de resposta em **JSON**

- Feedback de sucesso ou erro exibido na interface.

---

## Fluxo da aplicação

1. O usuário preenche o formulário.
2. O JavaScript valida os campos.
3. Os dados são enviados via **Fetch API** para `processo_contato.php`.
4. O PHP valida novamente os dados (segurança).
5. O servidor retorna uma resposta **JSON**.
6. A interface mostra mensagem de sucesso ou erro.

---

## Estrutura do projeto
