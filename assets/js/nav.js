 const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        // ===== FUNCIÓN PARA ASIGNAR EVENTOS EN MÓVIL =====
        function setupMobileMenu() {
            // Eliminar eventos anteriores para evitar duplicados
            document.querySelectorAll('.nav-menu > li > a').forEach(link => {
                link.removeEventListener('click', handleMainLink);
            });
            document.querySelectorAll('.dropdown-content li > a').forEach(link => {
                link.removeEventListener('click', handleSubLink);
            });

            // Asignar eventos solo si estamos en móvil
            if (window.innerWidth <= 992) {
                document.querySelectorAll('.nav-menu > li > a').forEach(link => {
                    link.addEventListener('click', handleMainLink);
                });
                document.querySelectorAll('.dropdown-content li > a').forEach(link => {
                    link.addEventListener('click', handleSubLink);
                });
            }
        }

        // ===== MANEJADOR PARA LINKS PRINCIPALES =====
        function handleMainLink(e) {
            const parentLi = this.closest('li');
            const dropdown = parentLi.querySelector('.dropdown-content');
            if (dropdown) {
                e.preventDefault();
                // Cerrar otros dropdowns del mismo nivel
                document.querySelectorAll('.nav-menu > li.open').forEach(other => {
                    if (other !== parentLi) other.classList.remove('open');
                });
                parentLi.classList.toggle('open');
            }
        }

        // ===== MANEJADOR PARA SUB-LINKS =====
        function handleSubLink(e) {
            const parentLi = this.closest('li');
            const sub = parentLi.querySelector('.sub-dropdown');
            if (sub) {
                e.preventDefault();
                parentLi.classList.toggle('open');
            }
        }

        // ===== ABRIR/CERRAR HAMBURGUESA =====
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // ===== CERRAR MENÚ AL HACER CLIC FUERA =====
        document.addEventListener('click', function(e) {
            const header = document.querySelector('.navbar');
            if (!header.contains(e.target) && window.innerWidth <= 992) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.querySelectorAll('.nav-menu > li.open').forEach(li => li.classList.remove('open'));
                document.querySelectorAll('.dropdown-content li.open').forEach(li => li.classList.remove('open'));
            }
        });

        // ===== INICIALIZAR Y RE-EVALUAR AL REDIMENSIONAR =====
        setupMobileMenu();
        window.addEventListener('resize', function() {
            // Si pasa a desktop, cerrar todo
            if (window.innerWidth > 992) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.querySelectorAll('.nav-menu > li.open').forEach(li => li.classList.remove('open'));
                document.querySelectorAll('.dropdown-content li.open').forEach(li => li.classList.remove('open'));
            }
            setupMobileMenu();
        });



