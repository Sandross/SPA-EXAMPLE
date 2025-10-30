export class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
        
        if (this.form) {
            this.init();
        }
    }

    init() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validate()) {
                this.handleSubmit();
            } else {
                this.showErrors();
            }
        });
    }

    validateField(input) {
        const value = input.value.trim();
        const name = input.name;
        const type = input.type;

        this.errors[name] = null;

        if (input.hasAttribute('required') && !value) {
            this.errors[name] = 'Este campo é obrigatório.';
            return false;
        }

        if (type === 'email' && value && !this.isValidEmail(value)) {
            this.errors[name] = 'Por favor, insira um e-mail válido.';
            return false;
        }

        if (input.hasAttribute('minlength')) {
            const minLength = parseInt(input.getAttribute('minlength'));
            if (value.length < minLength) {
                this.errors[name] = `Este campo deve ter no mínimo ${minLength} caracteres.`;
                return false;
            }
        }

        if (input.hasAttribute('pattern')) {
            const pattern = new RegExp(input.getAttribute('pattern'));
            if (value && !pattern.test(value)) {
                this.errors[name] = 'Formato inválido.';
                return false;
            }
        }

        return true;
    }

    validate() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    clearFieldError(input) {
        const name = input.name;
        if (this.errors[name]) {
            this.errors[name] = null;
            this.removeError(input);
        }
    }

    showErrors() {
        Object.keys(this.errors).forEach(fieldName => {
            if (this.errors[fieldName]) {
                const input = this.form.querySelector(`[name="${fieldName}"]`);
                if (input) {
                    this.showFieldError(input, this.errors[fieldName]);
                }
            }
        });
    }

    showFieldError(input, message) {
        input.classList.add('error');
        
        let errorElement = input.parentElement.querySelector('.form-error');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'form-error';
            input.parentElement.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }

    removeError(input) {
        input.classList.remove('error');
        const errorElement = input.parentElement.querySelector('.form-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    handleSubmit() {
        const formData = new FormData(this.form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });

        this.onSuccess(data);
    }

    onSuccess(data) {
        this.form.reset();
        
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.textContent = 'Formulário enviado com sucesso!';
        successMessage.style.marginTop = '1rem';
        successMessage.style.padding = '1rem';
        successMessage.style.background = '#d4edda';
        successMessage.style.border = '1px solid #c3e6cb';
        successMessage.style.borderRadius = '5px';
        successMessage.style.color = '#155724';
        
        this.form.insertAdjacentElement('afterend', successMessage);
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

