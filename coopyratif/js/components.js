/* components.js */

const Components = {
    renderNavbar() {
        return `
            <nav class="fixed top-0 left-0 right-0 h-20 bg-white border-b border-border z-50 px-8 flex items-center justify-between shadow-sm">
                <div class="flex items-center gap-2 cursor-pointer" onclick="Router.navigate('home')">
                    <span class="w-8 h-8 flex items-center justify-center bg-primary-orange text-white rounded-lg">C</span>
                    <span class="font-heading text-2xl font-bold text-text-dark underline decoration-primary-orange">CoopInvest <span class="text-gold">AI</span></span>
                </div>
                <!-- ... other nav items ... -->
            </nav>
        `;
    },

    init(page) {
        console.log(`Components: Initializing components for ${page}...`);
        // ... Logic to attach event listeners to specific page components ...
    }
};

window.initComponents = Components.init;
window.Navbar = Components.renderNavbar;
