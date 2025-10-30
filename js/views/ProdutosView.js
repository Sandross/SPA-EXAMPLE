export class ProdutosView {
    constructor(router) {
        this.router = router;
        this.produtos = this.loadProdutos();
    }

    loadProdutos() {
        const stored = localStorage.getItem('produtos');
        if (stored) {
            return JSON.parse(stored);
        }
        
        const defaultProdutos = [
            { id: 1, nome: 'Produto Premium', descricao: 'Descrição do produto premium com todas as características.', preco: 'R$ 299,90' },
            { id: 2, nome: 'Produto Standard', descricao: 'Descrição do produto standard para uso diário.', preco: 'R$ 149,90' },
            { id: 3, nome: 'Produto Básico', descricao: 'Descrição do produto básico com funcionalidades essenciais.', preco: 'R$ 79,90' }
        ];
        
        localStorage.setItem('produtos', JSON.stringify(defaultProdutos));
        return defaultProdutos;
    }

    render() {
        const app = document.getElementById('app');
        
        let produtosHTML = '<div class="page"><h1 class="page-title">Nossos Produtos</h1><ul class="produto-lista">';
        
        this.produtos.forEach(produto => {
            produtosHTML += `
                <li class="produto-item">
                    <div class="produto-nome">${produto.nome}</div>
                    <div class="produto-descricao">${produto.descricao}</div>
                    <div class="produto-preco">${produto.preco}</div>
                </li>
            `;
        });
        
        produtosHTML += '</ul></div>';
        
        app.innerHTML = produtosHTML;
    }

    destroy() {
        const app = document.getElementById('app');
        app.innerHTML = '';
    }
}

