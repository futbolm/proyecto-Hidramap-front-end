  // ===== FUNCIÓN PARA MOSTRAR RESULTADOS =====
    function renderResults(items) {
        if (items.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    <i class="fa-solid fa-search"></i>
                    No se encontraron resultados para "<strong>${searchInputModal.value}</strong>"
                </div>
            `;
            return;
        }
        
        searchResults.innerHTML = items.map(item => `
            <div class="search-result-item" data-url="${item.url}">
                ${item.name}
                <span style="color: #A0A0A0; font-size: 14px; margin-left: 10px;">${item.type}</span>
            </div>
        `).join('');
        
        document.querySelectorAll('.search-result-item').forEach(el => {
            el.addEventListener('click', function() {
                const url = this.dataset.url;
                if (url) {
                    window.location.href = url;
                    closeSearch();
                }
            });
        });
    }

    // ===== FUNCIÓN DE BÚSQUEDA =====
    function performSearch(query) {
        const trimmedQuery = query.trim().toLowerCase();
        
        if (trimmedQuery === '') {
            renderResults(searchData);
            return;
        }
        
        const filtered = searchData.filter(item => 
            item.name.toLowerCase().includes(trimmedQuery) ||
            item.type.toLowerCase().includes(trimmedQuery)
        );
        
        renderResults(filtered);
    }

    // ===== ABRIR BUSCADOR =====
    function openSearch(query = '') {
        searchOverlay.classList.add('active');
        if (query) {
            searchInputModal.value = query;
            performSearch(query);
        } else {
            searchInputModal.value = '';
            renderResults(searchData);
        }
        setTimeout(() => {
            searchInputModal.focus();
            if (query) {
                searchInputModal.setSelectionRange(query.length, query.length);
            }
        }, 100);
    }

    // ===== CERRAR BUSCADOR =====
    function closeSearch() {
        searchOverlay.classList.remove('active');
        searchInputModal.value = '';
        renderResults(searchData);
    }

    // ===== EVENTO: Botón móvil =====
    searchBtn.addEventListener('click', function() {
        openSearch();
    });

    // ===== EVENTO: Desktop input =====
    if (searchInputDesktop) {
        searchInputDesktop.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 0) {
                if (!searchOverlay.classList.contains('active')) {
                    openSearch(query);
                } else {
                    searchInputModal.value = query;
                    performSearch(query);
                }
            } else {
                if (searchOverlay.classList.contains('active')) {
                    closeSearch();
                }
            }
        });
    }

    // ===== EVENTO: Modal input =====
    searchInputModal.addEventListener('input', function() {
        const query = this.value;
        if (searchInputDesktop) {
            searchInputDesktop.value = query;
        }
        performSearch(query);
    });

    // ===== EVENTO: Cerrar =====
    searchClose.addEventListener('click', closeSearch);

    // ===== EVENTO: Clic fuera =====
    searchOverlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeSearch();
        }
    });

    // ===== EVENTO: ESC =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            closeSearch();
        }
    });

    // ===== INICIALIZAR =====
    renderResults(searchData);

    // ===== MENÚ HAMBURGUESA =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.addEventListener('click', function(e) {
            const header = document.querySelector('.navbar');
            if (!header.contains(e.target) && window.innerWidth <= 992) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.querySelectorAll('.nav-menu > li.open').forEach(li => li.classList.remove('open'));
                document.querySelectorAll('.dropdown-content li.open').forEach(li => li.classList.remove('open'));
            }
        });

        function setupMobileMenu() {
            document.querySelectorAll('.nav-menu > li > a').forEach(link => {
                link.removeEventListener('click', handleMainLink);
            });
            document.querySelectorAll('.dropdown-content li > a').forEach(link => {
                link.removeEventListener('click', handleSubLink);
            });

            if (window.innerWidth <= 992) {
                document.querySelectorAll('.nav-menu > li > a').forEach(link => {
                    link.addEventListener('click', handleMainLink);
                });
                document.querySelectorAll('.dropdown-content li > a').forEach(link => {
                    link.addEventListener('click', handleSubLink);
                });
            }
        }

        function handleMainLink(e) {
            const parentLi = this.closest('li');
            const dropdown = parentLi.querySelector('.dropdown-content');
            if (dropdown) {
                e.preventDefault();
                document.querySelectorAll('.nav-menu > li.open').forEach(other => {
                    if (other !== parentLi) other.classList.remove('open');
                });
                parentLi.classList.toggle('open');
            }
        }

        function handleSubLink(e) {
            const parentLi = this.closest('li');
            const sub = parentLi.querySelector('.sub-dropdown');
            if (sub) {
                e.preventDefault();
                parentLi.classList.toggle('open');
            }
        }

        setupMobileMenu();
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.querySelectorAll('.nav-menu > li.open').forEach(li => li.classList.remove('open'));
                document.querySelectorAll('.dropdown-content li.open').forEach(li => li.classList.remove('open'));
            }
            setupMobileMenu();
        });
    }