(function ($) {
    "use strict";

    /* ── Spinner ── */
    setTimeout(function () {
        if ($('#spinner').length) {
            $('#spinner').removeClass('show').css({ opacity: 0, visibility: 'hidden' });
        }
    }, 1);

    /* ── WOW.js animations ── */
    new WOW().init();

    /* ── Counter Up ── */
    $('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 2000 });

    /* ── Typed.js ── */
    if ($('.typed-text-output').length) {
        var strings = $('.typed-text').text();
        new Typed('.typed-text-output', {
            strings: strings.split(', '),
            typeSpeed: 80,
            backSpeed: 40,
            backDelay: 2000,
            smartBackspace: false,
            loop: true
        });
    }

    /* ── Skill bar animation via Waypoints ── */
    $('.skill-bar').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            var target = $(this).attr('aria-valuenow') + '%';
            $(this).css('width', target);
        });
    }, { offset: '85%' });

    /* ── Portfolio card click → open lightbox gallery ── */
    $(document).on('click', '.pf-clickable', function () {
        var group = $(this).data('gallery');
        $('a[data-lightbox="' + group + '"]:first').trigger('click');
    });

    /* ── Portfolio Isotope ── */
    var $grid = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows',
        transitionDuration: '0.4s',
        fitRows: {
            gutter: 0
        }
    });

    // Update count label
    function updateCount() {
        var visible = $grid.data('isotope').filteredItems.length;
        $('#portfolio-count').text(visible + ' Project' + (visible !== 1 ? 's' : ''));
    }
    updateCount();

    $('#portfolio-flters .filter-btn').on('click', function () {
        $('#portfolio-flters .filter-btn').removeClass('active');
        $(this).addClass('active');
        $grid.isotope({ filter: $(this).data('filter') });
        setTimeout(updateCount, 450);
    });

    /* ── Lightbox settings ── */
    if (typeof lightbox !== 'undefined') {
        lightbox.option({ resizeDuration: 300, wrapAround: true, albumLabel: 'Image %1 of %2' });
    }

    /* ── Active nav link on scroll ── */
    var sections = $('section[id]');
    $(window).on('scroll', function () {
        var scrollY = $(this).scrollTop();
        sections.each(function () {
            var offset = $(this).offset().top - 120;
            var height = $(this).outerHeight();
            var id     = $(this).attr('id');
            if (scrollY >= offset && scrollY < offset + height) {
                $('.sidebar-nav a').removeClass('active');
                $('.sidebar-nav a[href="#' + id + '"]').addClass('active');
            }
        });

        /* Back to top */
        if (scrollY > 150) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    /* ── Back to top click ── */
    $('.back-to-top').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 800, 'swing');
    });

    /* ── Contact form (basic client-side feedback) ── */
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        var btn = $(this).find('button[type="submit"]');
        btn.html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...');
        setTimeout(function () {
            btn.html('<i class="fas fa-check me-2"></i>Message Sent!');
            setTimeout(function () {
                btn.html('<i class="fas fa-paper-plane me-2"></i>Send Message');
            }, 3000);
        }, 1500);
    });

})(jQuery);
