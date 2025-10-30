import { Router } from './router/Router.js';
import { HomeView } from './views/HomeView.js';
import { ProdutosView } from './views/ProdutosView.js';
import { ContatoView } from './views/ContatoView.js';
import { SobreView } from './views/SobreView.js';

const router = new Router();

router.addRoute('home', HomeView);
router.addRoute('produtos', ProdutosView);
router.addRoute('contato', ContatoView);
router.addRoute('sobre', SobreView);

router.init();

