// Nonith Rao · portfolio
// (the .js class that turns these behaviours on is added by an inline script in the page head)

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover)').matches;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const navHeight = () => {
    const nav = document.querySelector('.nav');
    return nav ? nav.offsetHeight : 64;
};
// one scroll handler per feature, each run at most once per frame
const onScrollFrame = (fn) => {
    let ticking = false;
    const run = () => {
        ticking = false;
        fn();
    };
    const queue = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(run);
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return queue;
};

// --- BACKGROUND LIGHT: a soft glow that follows the pointer with a little lag ---
(() => {
    const spot = document.querySelector('.bg-spot');
    if (!spot || !canHover || reduceMotion) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    let running = false;
    const step = () => {
        x += (tx - x) * 0.12;
        y += (ty - y) * 0.12;
        spot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) requestAnimationFrame(step);
        else running = false;
    };
    window.addEventListener('pointermove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        spot.classList.add('on');
        if (!running) {
            running = true;
            requestAnimationFrame(step);
        }
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => spot.classList.remove('on'));
})();

// --- READING PROGRESS: the thin line under the top bar ---
(() => {
    const bar = document.querySelector('.progress i');
    if (!bar) return;
    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;
    };
    onScrollFrame(update)();
})();

// --- SLIDES: a window with tabs and slides (shared by the pinned SvgForge window and the MOSS store) ---
const slideshow = (root) => {
    const slides = [...root.querySelectorAll('.slide')];
    const tabs = [...root.querySelectorAll('.pin-tab')];
    const count = root.querySelector('.pin-count');
    const title = root.querySelector('.pin-title');
    const text = root.querySelector('.pin-text');
    const state = { slides, tabs, current: -1 };
    state.show = (index) => {
        if (index === state.current) return;
        state.current = index;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
        tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
        if (count) count.textContent = `${index + 1} / ${slides.length}`;
        const slide = slides[index];
        if (title && slide.dataset.title) title.textContent = slide.dataset.title;
        if (text && slide.dataset.text) text.textContent = slide.dataset.text;
    };
    return state;
};

// Windows that only switch by tab (MOSS store). Arrow keys move between tabs.
document.querySelectorAll('[data-tabs]').forEach((root) => {
    const s = slideshow(root);
    s.tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => s.show(i));
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const next = (s.current + (e.key === 'ArrowRight' ? 1 : -1) + s.slides.length) % s.slides.length;
            s.show(next);
            s.tabs[next].focus();
        });
    });
    s.show(0);
});

// --- PINNED WINDOWS: the window stays in place while the page scrolls, and the slide inside it changes ---
// Same idea as the SvgForge examples window. When a window is taller than the screen it isn't pinned,
// and its tabs switch slides on their own.
document.querySelectorAll('[data-pin]').forEach((track) => {
    const pin = track.querySelector('.pin');
    const s = slideshow(track);
    let pinned = false;
    track.style.setProperty('--n', s.slides.length);

    // Pin only when the whole window fits under the top bar; centre it in the space below the bar
    const fit = () => {
        const bar = navHeight();
        const height = pin.offsetHeight;
        const top = Math.round(Math.max(bar + 14, (window.innerHeight - height + bar) / 2));
        track.style.setProperty('--pin-h', height + 'px');
        track.style.setProperty('--pin-top', top + 'px');
        const fits = top + height + 12 <= window.innerHeight;
        if (fits !== pinned) {
            pinned = fits;
            track.classList.toggle('pin-on', pinned);
        }
    };
    const geometry = () => {
        const box = track.getBoundingClientRect();
        return { box, range: box.height - pin.offsetHeight, top: parseFloat(getComputedStyle(pin).top) || 0 };
    };
    // How far the page has scrolled through the track picks the slide: 0 = just pinned, 1 = about to let go
    const queue = onScrollFrame(() => {
        if (!pinned) return;
        const { box, range, top } = geometry();
        const progress = range > 0 ? (top - box.top) / range : 0;
        s.show(clamp(Math.floor(progress * s.slides.length), 0, s.slides.length - 1));
    });
    // A tab scrolls to the middle of its slide's stretch while pinned, or just switches when not
    s.tabs.forEach((tab, i) => tab.addEventListener('click', () => {
        if (!pinned) {
            s.show(i);
            return;
        }
        const { box, range, top } = geometry();
        window.scrollTo({ top: window.scrollY + box.top - top + range * (i + 0.5) / s.slides.length, behavior: 'smooth' });
    }));
    const refit = () => {
        fit();
        queue();
    };
    s.show(0);
    fit();
    window.addEventListener('resize', refit);
    window.addEventListener('load', refit);
    if (document.fonts) document.fonts.ready.then(refit);
    queue();
});

// --- DESIGN PORTFOLIO: scrolling down moves the brands sideways, one at a time ---
// A brand whose window has [data-inner] (the MOSS website) first scrolls down its own page, then slides on.
// On phones (or with reduced motion) the track stays a swipe carousel and the arrows step through it.
(() => {
    const hs = document.querySelector('[data-hscroll]');
    if (!hs) return;
    const pin = hs.querySelector('.h-pin');
    const track = hs.querySelector('.h-track');
    const panels = [...hs.querySelectorAll('.panel')];
    const n = panels.length;
    const countEl = hs.querySelector('.h-count b');
    const nameEl = hs.querySelector('.h-name');
    const bar = hs.querySelector('.h-bar i');
    const prev = hs.querySelector('.h-prev');
    const next = hs.querySelector('.h-next');
    let pinned = false;
    let active = -1;
    let preloaded = false;

    // the stretches of scroll: an 'inner' stretch where a window scrolls its page, and a 'move' stretch between brands
    const inner = panels.map((panel) => {
        const win = panel.querySelector('[data-inner]');
        return win ? { view: win.querySelector('.site-view'), page: win.querySelector('.site-page'), dist: 0 } : null;
    });
    const segments = [];
    const restAt = [];                      // where (in stretches) each brand first sits still
    panels.forEach((panel, i) => {
        restAt[i] = segments.length;
        if (inner[i]) segments.push({ kind: 'inner', i });
        if (i < n - 1) segments.push({ kind: 'move', i });
    });
    const total = segments.length;
    hs.style.setProperty('--n', total + 1);

    // hold still for a moment at both ends of every stretch, ease in between
    const hold = (t) => {
        const u = clamp((t - 0.2) / 0.6, 0, 1);
        return u * u * (3 - 2 * u);
    };
    const setInner = (i, amount) => {
        const w = inner[i];
        if (!w) return;
        w.page.style.transform = amount ? `translate3d(0, ${(-amount * w.dist).toFixed(1)}px, 0)` : '';
        w.page.style.setProperty('--t', amount.toFixed(3));   // drives the feature grid's fade-in
    };
    const setActive = (index, progress) => {
        if (index !== active) {
            active = index;
            if (countEl) countEl.textContent = String(index + 1).padStart(2, '0');
            if (nameEl) nameEl.textContent = panels[index].dataset.name || '';
            panels.forEach((panel, k) => panel.classList.toggle('is-active', k === index));
            if (prev) prev.disabled = index === 0;
            if (next) next.disabled = index === n - 1;
        }
        if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    // shrink a brand card a little if it is taller than the space it has on a short screen
    const fitPanels = () => {
        panels.forEach((panel) => {
            const card = panel.querySelector('.panel-card');
            card.style.setProperty('--fit', '1');
            if (!pinned) return;
            const style = getComputedStyle(panel);
            const room = panel.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
            const need = card.offsetHeight;
            if (need > room) card.style.setProperty('--fit', (room / need).toFixed(3));
        });
        inner.forEach((w) => {
            if (w) w.dist = pinned ? Math.max(0, w.page.offsetHeight - w.view.clientHeight) : 0;
        });
    };
    const mode = () => {
        const should = window.innerWidth > 760 && window.innerHeight >= 520 && !reduceMotion;
        if (should !== pinned) {
            pinned = should;
            hs.classList.toggle('h-on', pinned);
            track.style.transform = '';
            track.scrollLeft = 0;
            inner.forEach((w, i) => setInner(i, 0));
        }
        fitPanels();
    };
    const geometry = () => {
        const box = hs.getBoundingClientRect();
        return { box, range: box.height - pin.offsetHeight };
    };
    const update = () => {
        if (!preloaded && hs.getBoundingClientRect().top < window.innerHeight * 2) {
            // load the brands that are still off to the side, so they are ready when they slide in
            preloaded = true;
            track.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
        }
        if (pinned) {
            const { box, range } = geometry();
            const progress = range > 0 ? clamp((navHeight() - box.top) / range, 0, 1) : 0;
            const s = progress * total;
            const k = Math.min(total - 1, Math.floor(s));
            const t = s - k;
            const seg = segments[k];
            const x = seg.kind === 'move' ? seg.i + hold(t) : seg.i;
            track.style.transform = `translate3d(${(-x * 100).toFixed(3)}%, 0, 0)`;
            inner.forEach((w, i) => {
                if (!w) return;
                const own = segments.findIndex((g) => g.kind === 'inner' && g.i === i);
                setInner(i, k > own ? 1 : k < own ? 0 : hold(t));
            });
            setActive(Math.round(x), progress);
        } else {
            const max = track.scrollWidth - track.clientWidth;
            const progress = max > 0 ? clamp(track.scrollLeft / max, 0, 1) : 0;
            setActive(Math.round(progress * (n - 1)), progress);
        }
    };
    const queue = onScrollFrame(update);
    const go = (index) => {
        const i = clamp(index, 0, n - 1);
        if (pinned) {
            const { box, range } = geometry();
            window.scrollTo({ top: window.scrollY + box.top - navHeight() + range * (restAt[i] / total) + 1, behavior: 'smooth' });
        } else {
            track.scrollTo({ left: panels[i].offsetLeft - (track.clientWidth - panels[i].offsetWidth) / 2, behavior: 'smooth' });
        }
    };
    if (prev) prev.addEventListener('click', () => go(active - 1));
    if (next) next.addEventListener('click', () => go(active + 1));
    // keyboard users: tabbing into a brand brings it into view
    hs.addEventListener('focusin', (e) => {
        const i = panels.findIndex((panel) => panel.contains(e.target));
        if (i >= 0 && i !== active) go(i);
    });
    track.addEventListener('scroll', queue, { passive: true });
    const refresh = () => {
        mode();
        queue();
    };
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    if (document.fonts) document.fonts.ready.then(refresh);
    track.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', () => { if (pinned) { fitPanels(); queue(); } }, { once: true });
    });
    refresh();
})();

// --- MOTION POSTER: hover to play with a mouse, tap to play or stop on touch screens ---
document.querySelectorAll('.motion-preview').forEach((container) => {
    const video = container.querySelector('.preview-video');
    const stop = () => {
        video.pause();
        video.currentTime = 0;
        container.classList.remove('playing');
    };
    if (canHover) {
        container.addEventListener('mouseenter', () => video.play().catch(() => {}));
        container.addEventListener('mouseleave', stop);
    } else {
        container.addEventListener('click', () => {
            if (video.paused) {
                container.classList.add('playing');
                video.play().catch(() => {});
            } else {
                stop();
            }
        });
    }
});

// --- FADE IN ON SCROLL ---
if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
} else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}

// --- TOP BAR: mark the section in view ---
const navLinks = [...document.querySelectorAll('.nav-links a')];
if (navLinks.length && 'IntersectionObserver' in window) {
    const mark = (id) => navLinks.forEach((link) => {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) mark(entry.target.id);
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section').forEach((section) => sectionObserver.observe(section));
}

// --- SVGFORGE COLOURS: while the SvgForge case study is on screen, the page takes on SvgForge's own light look ---
(() => {
    const sf = document.getElementById('svgforge');
    if (!sf || !('IntersectionObserver' in window)) return;
    const chat = document.getElementById('svgforge-chat');
    let caseVisible = false;
    let chatVisible = false;
    function applyTheme() {
        document.body.classList.toggle('sf-mode', caseVisible && !chatVisible);
        document.body.classList.toggle('chat-mode', chatVisible);
    }
    new IntersectionObserver(([entry]) => {
        caseVisible = entry.isIntersecting;
        applyTheme();
    }, { rootMargin: '-40% 0px -40% 0px' }).observe(sf);
    if (chat) {
        new IntersectionObserver(([entry]) => {
            chatVisible = entry.isIntersecting;
            applyTheme();
        }).observe(chat);
    }
})();
