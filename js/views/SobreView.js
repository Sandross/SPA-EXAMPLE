export class SobreView {
    constructor(router) {
        this.router = router;
        this.template = `
            <div class="page">
                <div class="about-content">
                    <h1 class="page-title">Sobre Nós</h1>
                    <p class="page-subtitle">Conheça mais sobre nossa missão e valores</p>
                    
                    <p style="margin-bottom: 1.5rem; line-height: 1.8;">
                        Somos uma <span class="highlight">empresa inovadora</span> dedicada a criar soluções web 
                        modernas e intuitivas. Nossa missão é entregar experiências digitais excepcionais que 
                        conectam pessoas e transformam negócios.
                    </p>
                    
                    <p style="margin-bottom: 1.5rem; line-height: 1.8;">
                        Utilizamos as <span class="highlight">mais recentes tecnologias</span> do mercado, 
                        incluindo JavaScript ES6+, SPA (Single Page Applications) e padrões arquiteturais modernos 
                        para garantir performance e escalabilidade.
                    </p>
                    
                    <p style="margin-bottom: 2rem; line-height: 1.8;">
                        Nossos valores fundamentais incluem: <span class="highlight">inovação</span>, 
                        <span class="highlight">qualidade</span>, <span class="highlight">comprometimento</span> e 
                        <span class="highlight">excelência</span> em cada projeto que desenvolvemos.
                    </p>
                    
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: 10px; text-align: center;">
                        <h2 style="margin-bottom: 1rem;">Tecnologias Utilizadas</h2>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                            <div>HTML5</div>
                            <div>CSS3</div>
                            <div>JavaScript ES6+</div>
                            <div>SPA Architecture</div>
                            <div>LocalStorage</div>
                            <div>Modular JS</div>
                        </div>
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

