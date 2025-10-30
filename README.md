# Trabalho 3 - Aplicação Web Dinâmica com SPA

Aplicação web moderna implementando Single Page Application (SPA) com JavaScript modular.

## 📁 Estrutura do Projeto

```
trabalho-3/
├── index.html              # Arquivo HTML principal
├── css/
│   └── styles.css          # Estilos da aplicação
├── js/
│   ├── main.js             # Arquivo principal de inicialização
│   ├── router/
│   │   └── Router.js       # Sistema de roteamento SPA
│   ├── views/
│   │   ├── HomeView.js     # View da página inicial
│   │   ├── ProdutosView.js # View de produtos
│   │   ├── ContatoView.js  # View de contato com formulário
│   │   └── SobreView.js    # View sobre
│   ├── modules/
│   │   └── FormValidator.js # Validador de formulários
│   └── utils/
│       └── Template.js      # Sistema de templates
└── images/                 # Pasta para imagens (vazia)
```

## 🚀 Como Executar

1. Abra um terminal na pasta do projeto
2. Execute um servidor HTTP local:

```bash
python3 -m http.server 8000
```

3. Abra o navegador e acesse: `http://localhost:8000`

## ✨ Funcionalidades Implementadas

### Single Page Application (SPA)
- Navegação sem recarregar a página completa
- Sistema de roteamento baseado em hash (#)
- Transições suaves entre páginas

### Sistema de Templates
- Classe Template para renderização dinâmica
- Suporte a substituição de variáveis

### Validação de Formulários
- Validação em tempo real
- Mensagens de erro personalizadas
- Suporte a múltiplos tipos de validação:
  - Campos obrigatórios
  - Validação de e-mail
  - Tamanho mínimo de caracteres
  - Validação por pattern (regex)
- Feedback visual de erros
- Mensagem de sucesso após envio

### Integração com Frameworks
- Arquitetura modular organizada
- Separação de responsabilidades
- Router básico para navegação SPA
- Sistema de templates dinâmico

### Armazenamento Local
- Uso de localStorage para persistência de dados
- Carregamento automático de produtos

### Páginas Implementadas
1. **Home** - Página inicial com cards informativos
2. **Produtos** - Lista de produtos armazenados localmente
3. **Contato** - Formulário com validação completa
4. **Sobre** - Informações sobre a aplicação e tecnologias

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (com Grid e Flexbox)
- JavaScript ES6+ (modules, classes, arrow functions)
- LocalStorage API

## 📋 Especificações Atendidas

✅ Manipulação do DOM
✅ Sistema de Single Page Application (SPA) básico
✅ Sistema de templates JavaScript
✅ Sistema de verificação de consistência de dados em formulários
✅ Aviso ao usuário de preenchimento incorreto
✅ Código JavaScript modular organizado por funcionalidade
✅ Estrutura de pastas organizada

## 🎨 Design

Interface moderna com:
- Gradientes vibrantes
- Animações suaves
- Layout responsivo
- Cards interativos
- Feedback visual em formulários

