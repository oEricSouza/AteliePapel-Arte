# 🎨 Atelier Papel & Arte — Papelaria Personalizada

> Plataforma web responsiva para exibição de catálogo, carrinho de compras interativo e captação de encomendas sob medida para papelaria artesanal e personalizada.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📋 Sobre o Projeto

O **Atelier Papel & Arte** é uma vitrine virtual leve e moderna desenvolvida sem dependências de frameworks externos. O objetivo do sistema é facilitar a jornada de compra do cliente, permitindo filtrar produtos por categoria, gerenciar um carrinho de compras em tempo real e finalizar o pedido diretamente pelo **WhatsApp** com o resumo já formatado.

---

## ✨ Funcionalidades

- **Vitrine Dinâmica:** Renderização automática dos produtos a partir de uma base de dados em JavaScript.
- **Filtro por Categorias:** Filtragem instantânea sem recarregar a página (*Todos*, *Planners & Cadernos*, *Festas & Convites*, *Corporativo*).
- **Carrinho de Compras (Modal):**
  - Adição e agrupamento automático de itens repetidos.
  - Remoção individual de produtos.
  - Cálculo dinâmico de quantidade total e subtotal em Real (`R$`).
- **Checkout via WhatsApp:** Gera automaticamente uma mensagem estruturada com os itens escolhidos e o valor total, redirecionando o cliente para o atendimento da loja.
- **Formulário de Orçamento Sob Medida:** Captação de pedidos exclusivos com validação de campos e feedback visual imediato.
- **Design Responsivo:** Adaptado para desktops, tablets e smartphones.

---

## 🗂️ Estrutura de Pastas

```text
atelier-papel-e-arte/
├── index.html      # Estrutura semântica e seções da página
├── style.css       # Estilização, variáveis de cores e responsividade
├── script.js       # Lógica do catálogo, filtros, carrinho e WhatsApp
└── README.md       # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

Por utilizar apenas tecnologias web nativas (Vanilla), não é necessário instalar pacotes ou configurar servidores:

1. **Clone ou baixe** os arquivos deste repositório para uma pasta no seu computador.
2. Certifique-se de que `index.html`, `style.css` e `script.js` estejam no **mesmo diretório**.
3. Dê um duplo clique no arquivo **`index.html`** para abri-lo em qualquer navegador moderno (Chrome, Edge, Firefox, Safari).

---

## ⚙️ Personalização

Para adaptar o site à sua própria papelaria:

1. **Alterar o número do WhatsApp:**
   Abra o arquivo `script.js`, localize a linha abaixo e substitua pelo número comercial (com DDI `55` + DDD + número):
   ```javascript
   const phone = '5511999999999';
   ```

2. **Adicionar ou editar produtos:**
   No início do arquivo `script.js`, edite o array `products`:
   ```javascript
   const products = [
       {
           id: 1,
           name: "Nome do Produto",
           category: "planners", // categorias: planners, eventos, corporativo
           price: 89.90,
           description: "Descrição detalhada do item.",
           icon: "📓"
       }
   ];
   ```

3. **Alterar cores e identidade visual:**
   No topo do arquivo `style.css`, ajuste as variáveis dentro de `:root`:
   ```css
   :root {
       --bg-color: #fdfaf7;
       --primary-color: #c87d72;
       --secondary-color: #e8dcd5;
   }
   ```

---

## 📄 Licença

Este projeto é de uso livre para estudos e adaptações comerciais. Feito com carinho.