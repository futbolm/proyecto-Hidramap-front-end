

// ===== OCULTAR/MOSTRAR TOPBAR Y REDUCIR LOGO DESKTOP =====
let lastScrollTop = 0;
const topbar = document.querySelector('.topbarContainer');
const logoDesktop = document.querySelector('.logoDesktop');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    // === TOPBAR ===
    if (currentScroll > 80) {
        if (currentScroll > lastScrollTop) {
            // Scroll abajo - ocultar topbar
            topbar.classList.add('hidden');
        } else {
            // Scroll arriba - mostrar topbar
            topbar.classList.remove('hidden');
        }
    } else {
        // Arriba - mostrar siempre
        topbar.classList.remove('hidden');
    }
    
    // === LOGO DESKTOP REDUCIDO ===
    if (currentScroll > 50) {
        // Reducir logo desktop
        if (logoDesktop) logoDesktop.classList.add('scrolled');
    } else {
        // Restaurar logo desktop
        if (logoDesktop) logoDesktop.classList.remove('scrolled');
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});