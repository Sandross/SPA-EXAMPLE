import { Template } from '../utils/Template.js';

export class HomeView {
    constructor(router) {
        this.router = router;
        this.template = `
            <div class="page">
                <h1 class="page-title">Bem-vindo à Nossa Aplicação</h1>
                <p class="page-subtitle">Uma experiência SPA moderna e interativa</p>
                
                <div class="card-grid">
                    <div class="card">
                        <h2 class="card-title">Produtos</h2>
                        <p>Explore nossa variedade de produtos incríveis com qualidade garantida.</p>
                    </div>
                    
                    <div class="card">
                        <h2 class="card-title">Suporte</h2>
                        <p>Entre em contato conosco através do nosso formulário dedicado.</p>
                    </div>
                    
                    <div class="card">
                        <h2 class="card-title">Tecnologia</h2>
                        <p>Utilizamos as mais modernas tecnologias web para sua experiência.</p>
                    </div>
                </div>
            </div>
        `;
    }

    render() {
        const app = document.getElementById('app');
        app.innerHTML = this.template;
    }

    destroy() {
        const app = document.getElementById('app');
        app.innerHTML = '';
    }
}

