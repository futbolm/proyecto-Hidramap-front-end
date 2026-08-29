 // Configuración del slider de productos
        document.addEventListener('DOMContentLoaded', function() {
            const productsSwiper = new Swiper('.products-swiper', {
                slidesPerView: 4,
                spaceBetween: 20,
                loop: true,
                autoplay: {
            delay: 3000, // 3000ms = 3 segundos
            disableOnInteraction: false, // sigue autoplayeando aunque el usuario toque las flechas
            pauseOnMouseEnter: true // opcional: pausa si el mouse pasa por encima
        },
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
                autoplay: {
            delay: 3000, // 3000ms = 3 segundos
            disableOnInteraction: false, // sigue autoplayeando aunque el usuario toque las flechas
            pauseOnMouseEnter: true // opcional: pausa si el mouse pasa por encima
        },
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











 const servicesSwiper = new Swiper('.services-swiper', {
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        
        navigation: {
            nextEl: '.services-nav-next',
            prevEl: '.services-nav-prev',
        },
        breakpoints: {
            315: { slidesPerView: 1, spaceBetween: 15 },
            380: { slidesPerView: 1, spaceBetween: 5 },
            576: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 }
        }
    });





        /*scroll  */
        /* scroll */
const btn_scrolltop = document.getElementById("btn_scrolltop")
    btn_scrolltop.addEventListener('click', () => {
      window.scrollTo(0, 0)
    })

    window.onscroll = () => {
    add_btn_scrolltop()
    }

    const add_btn_scrolltop = () => {
    if (window.scrollY < 800) {
      btn_scrolltop.classList.remove("btn-scrolltop-active")
    } else {
      btn_scrolltop.classList.add("btn-scrolltop-active")
    }
    }

/* fin scroll*/





        