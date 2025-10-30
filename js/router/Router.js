export class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.currentView = null;
    }

    addRoute(path, view) {
        this.routes[path] = view;
    }

    navigateTo(path) {
        if (this.routes[path]) {
            if (this.currentView && typeof this.currentView.destroy === 'function') {
                this.currentView.destroy();
            }
            
            this.currentRoute = path;
            this.currentView = new this.routes[path](this);
            
            if (this.currentView && typeof this.currentView.render === 'function') {
                this.currentView.render();
            }
        }
    }

    init() {
        const path = window.location.hash.slice(1) || 'home';
        this.navigateTo(path);
        
        window.addEventListener('hashchange', () => {
            const newPath = window.location.hash.slice(1) || 'home';
            this.navigateTo(newPath);
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                window.location.hash = route;
            });
        });
    }
}

