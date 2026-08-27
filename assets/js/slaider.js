 // Configuración del slider de productos
        document.addEventListener('DOMContentLoaded', function() {
            const productsSwiper = new Swiper('.products-swiper', {
                slidesPerView: 4,
                spaceBetween: 20,
                loop: true,
                navigation: {
                    nextEl: '.products-swiper-nav.next',
                    prevEl: '.products-swiper-nav.prev',
                },
                breakpoints: {
                    315: {
                        slidesPerView: 1,
                        spaceBetween: 15
                    },
                    380: {
                        slidesPerView: 1,
                        spaceBetween: 5
                    },
                    576: {
                        slidesPerView: 2,
                        spaceBetween: 15
                    },
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 20
                    }
                }
            });
        });




        // Configuración del slider de logos
        document.addEventListener('DOMContentLoaded', function() {
            const logosSwiper = new Swiper('.logos-swiper', {
                slidesPerView: 5,
                spaceBetween: 20,
                loop: true,
                navigation: {
                    nextEl: '.logos-swiper-nav.next',
                    prevEl: '.logos-swiper-nav.prev',
                },
                breakpoints: {
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 15
                    },

                    500: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },

                    700: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    },

                    1024: {
                        slidesPerView: 5,
                        spaceBetween: 30
                    }
                }
            });
        });