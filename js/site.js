// Theme toggle (home page only) - View Transitions API + animated clip-path circle.
// The #themeToggle button is rendered only on the home page, so on every other
// page this block exits immediately. Dark is the default; light = html.light-theme.
(function () {
    var root = document.documentElement;
    var themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    var DURATION = 600;
    var busy = false;

    function setTheme(light) {
        root.classList.toggle('light-theme', light);
        try {
            localStorage.setItem('theme', light ? 'light' : 'dark');
        } catch (e) {}
    }

    themeToggle.addEventListener('click', function (e) {
        e.preventDefault();
        if (busy) return;

        // Direction comes from the current state: going dark = currently light.
        var goingDark = root.classList.contains('light-theme');
        var goingLight = !goingDark;

        var reduceMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (typeof document.startViewTransition !== 'function' || reduceMotion) {
            setTheme(goingLight);
            return;
        }

        // Wave origin = centre of the button; radius = distance to the farthest viewport corner.
        var rect = themeToggle.getBoundingClientRect();
        var x = rect.left + rect.width / 2;
        var y = rect.top + rect.height / 2;

        busy = true;
        var animation = null;

        // Colours must change at once underneath the wave, not fade on their own.
        root.classList.add('theme-switching');

        // Going light: the old (dark) snapshot must sit on top and shrink away.
        if (goingLight) root.classList.add('to-light');

        function cleanup() {
            if (animation) {
                try { animation.cancel(); } catch (err) {}
                animation = null;
            }
            root.classList.remove('to-light', 'theme-switching');
            busy = false;
        }

        var transition;
        try {
            transition = document.startViewTransition(function () {
                setTheme(goingLight);
            });
        } catch (err) {
            setTheme(goingLight);
            cleanup();
            return;
        }

        transition.ready.then(function () {
            // On phones the snapshot also covers the area behind the address bar, so it can be
            // taller than the viewport. Shift the origin so the wave starts exactly at the button.
            var group = getComputedStyle(root, '::view-transition-group(root)');
            var snapHeight = parseFloat(group.height) || window.innerHeight;
            var cy = y + Math.max(0, snapHeight - window.innerHeight);
            var r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(cy, snapHeight - cy));
            var from = 'circle(0px at ' + x + 'px ' + cy + 'px)';
            var to = 'circle(' + r + 'px at ' + x + 'px ' + cy + 'px)';

            animation = root.animate(
                { clipPath: goingLight ? [to, from] : [from, to] },
                {
                    duration: DURATION,
                    easing: 'ease-in-out',
                    fill: 'forwards',
                    pseudoElement: goingLight
                        ? '::view-transition-old(root)'
                        : '::view-transition-new(root)'
                }
            );
        }).catch(function () {
            // Transition was skipped (e.g. hidden tab): the DOM update still ran,
            // and transition.finished below resets the state.
        });

        // Only reset once the transition has really finished.
        transition.finished.then(cleanup, cleanup);
    });
})();

// Header transparency on scroll
(function () {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var threshold = 80;

    function updateHeader() {
        if (window.scrollY < threshold) {
            header.classList.add('is-transparent');
        } else {
            header.classList.remove('is-transparent');
        }
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
})();

// Subtle parallax tilt for glass cards (purely visual, no functional change)
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var cards = document.querySelectorAll('.news-card, .service-card, .feature-item');
    if (!cards.length) return;

    cards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            var rect = card.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = 'translateY(-6px) perspective(900px) rotateX(' + (y * -3) + 'deg) rotateY(' + (x * 3) + 'deg)';
        });
        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
        });
    });
})();

// Mobile header: keep every button at its normal size; if the row is too narrow, hide only the site name.
(function () {
    var header = document.querySelector('.site-header');
    var row = header && header.querySelector('.header-inner');
    if (!row) return;

    function fit() {
        header.classList.remove('no-logo-text');
        if (window.innerWidth > 780) return;
        var cs = getComputedStyle(row);
        var gap = parseFloat(cs.columnGap) || 0;
        var need = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
        var count = 0;
        Array.prototype.forEach.call(row.children, function (el) {
            var s = getComputedStyle(el);
            if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') return;
            need += el.getBoundingClientRect().width;
            count++;
        });
        need += gap * (count - 1) + 16; // a little breathing room around the logo
        if (need > row.clientWidth) header.classList.add('no-logo-text');
    }

    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
