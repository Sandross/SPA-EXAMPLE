export class Template {
    static render(template, data = {}) {
        let html = template;
        
        const regex = /\{\{(\w+)\}\}/g;
        html = html.replace(regex, (match, key) => {
            return data[key] !== undefined ? data[key] : match;
        });

        return html;
    }

    static createElement(htmlString) {
        const div = document.createElement('div');
        div.innerHTML = htmlString.trim();
        return div.firstChild;
    }
}

