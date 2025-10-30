import { FormValidator } from '../modules/FormValidator.js';

export class ContatoView {
    constructor(router) {
        this.router = router;
        this.validator = null;
        this.template = `
            <div class="page">
                <h1 class="page-title">Entre em Contato</h1>
                <p class="page-subtitle">Preencha o formulário abaixo e entraremos em contato em breve</p>
                
                <form id="contato-form">
                    <div class="form-group">
                        <label for="nome" class="form-label">Nome Completo *</label>
                        <input 
                            type="text" 
                            id="nome" 
                            name="nome" 
                            class="form-input" 
                            required 
                            minlength="3"
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="email" class="form-label">E-mail *</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            class="form-input" 
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="telefone" class="form-label">Telefone</label>
                        <input 
                            type="tel" 
                            id="telefone" 
                            name="telefone" 
                            class="form-input"
                            pattern="[0-9]{10,11}"
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="assunto" class="form-label">Assunto *</label>
                        <input 
                            type="text" 
                            id="assunto" 
                            name="assunto" 
                            class="form-input" 
                            required
                            minlength="5"
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="mensagem" class="form-label">Mensagem *</label>
                        <textarea 
                            id="mensagem" 
                            name="mensagem" 
                            class="form-input" 
                            rows="5" 
                            required
                            minlength="10"
                        ></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">Enviar Mensagem</button>
                </form>
            </div>
        `;
    }

    render() {
        const app = document.getElementById('app');
        app.innerHTML = this.template;
        
        setTimeout(() => {
            this.validator = new FormValidator('contato-form');
        }, 100);
    }

    destroy() {
        if (this.validator) {
            this.validator = null;
        }
        
        const app = document.getElementById('app');
        app.innerHTML = '';
    }
}

