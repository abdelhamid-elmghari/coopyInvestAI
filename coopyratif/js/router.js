/* router.js */
const routes = {
    'auth': './pages/auth.html',
    'home': './pages/home.html',
    'products': './pages/products.html',
    'support': './pages/support.html',
    'agent': './pages/agent.html'
};

const Router = {
    async navigate(page) {
        const url = routes[page] || routes['auth'];
        console.log(`Router: Navigating to ${page} via ${url}`);
        
        const contentDiv = document.getElementById('page-content');
        contentDiv.classList.remove('page-transition');
        void contentDiv.offsetWidth; // Trigger reflow
        contentDiv.classList.add('page-transition');

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to load page');
            const html = await response.text();
            contentDiv.innerHTML = html;
            window.location.hash = page;
            
            // Re-initialize specific animations or scripts
            if (window.initPageAnimations) window.initPageAnimations();
            if (window.initComponents) window.initComponents(page);
        } catch (error) {
            console.error('Routing Error:', error);
            contentDiv.innerHTML = `<div class="p-20 text-center"><h2 class="text-2xl text-red-500">Erreur de chargement</h2><p>${error.message}</p></div>`;
        }
    },

    init() {
        window.addEventListener('hashchange', () => {
            const page = window.location.hash.replace('#', '');
            this.navigate(page);
        });
        
        const initialPage = window.location.hash.replace('#', '') || 'auth';
        this.navigate(initialPage);
    }
};

window.addEventListener('DOMContentLoaded', () => Router.init());
