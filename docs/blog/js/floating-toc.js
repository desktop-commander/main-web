/**
 * Side table of contents for blog posts
 *
 * An always-visible list of the post's headings, set in the left margin next
 * to the text column. It stays in view while the reader scrolls, highlights
 * the section they're reading, and shows a section's H3s only while that
 * section is active, so long posts don't get a wall of links.
 * Short pages (up to CONFIG.showAllMax headings, H2s and H3s together) show
 * every H3 all the time instead, as long as the full list fits the window.
 * Shown on wide screens only (where the margin has room for it).
 */
(function () {
    'use strict';

    const CONFIG = {
        minHeadings: 3,
        showAllMax: 12,      // up to this many headings: show all H3s, not just the active section's
        headingSelectors: 'h2, h3',
        contentSelector: '.single-post-content',
        minWidth: 1280,      // narrower screens have no room in the margin
        tocWidth: 210,       // px, keep in sync with .side-toc width in blog.css
        gap: 48,             // px between the list and the text column
        topOffset: 104       // px from the top of the window once it sticks (below the site header)
    };

    let headings = [];
    let toc = null;
    let content = null;

    function initSideTOC() {
        content = document.querySelector(CONFIG.contentSelector);
        if (!content) return;

        headings = Array.from(content.querySelectorAll(CONFIG.headingSelectors))
            // headings inside call-out boxes and FAQ items are not sections
            .filter((h) => !h.closest('.dc-mcp-cta, .dc-app-cta, details'));
        if (headings.length < CONFIG.minHeadings) return;

        headings.forEach((h, i) => { if (!h.id) h.id = `toc-heading-${i}`; });

        toc = buildTOC();
        document.body.appendChild(toc);
        buildMobileTOC();

        setShowAll();
        place();
        update();

        let ticking = false;
        const onChange = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => { place(); update(); ticking = false; });
        };
        window.addEventListener('scroll', onChange, { passive: true });
        toc.addEventListener('scroll', setFades, { passive: true });
        window.addEventListener('resize', onChange);
        window.addEventListener('resize', setShowAll);
    }

    // Short pages: show all H3s, unless the full list would be taller than the window
    // (then fall back to showing only the active section's H3s).
    function setShowAll() {
        if (!toc) return;
        const short = headings.length <= CONFIG.showAllMax;
        toc.classList.toggle('side-toc-all', short);
        if (short && toc.scrollHeight > window.innerHeight - CONFIG.topOffset - 24) {
            toc.classList.remove('side-toc-all');
        }
    }

    function buildTOC() {
        const nav = document.createElement('nav');
        nav.className = 'side-toc';
        nav.id = 'floating-toc';
        nav.setAttribute('aria-label', 'On this page');

        let html = '<p class="side-toc-title">On this page</p><ol class="side-toc-list">';
        let currentH2 = null;
        headings.forEach((h) => {
            const level = parseInt(h.tagName.substring(1), 10);
            if (level === 2) currentH2 = h.id;
            const text = h.textContent.trim().replace(/</g, '&lt;');
            html += `<li class="side-toc-item level-${level}" data-target="${h.id}"${level > 2 && currentH2 ? ` data-parent="${currentH2}"` : ''}>` +
                    `<a href="#${h.id}">${text}</a></li>`;
        });
        html += '</ol>';
        html += '<button type="button" class="side-toc-share" id="floating-share-btn">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' +
                '<span>Copy link</span></button>';
        nav.innerHTML = html;

        nav.querySelectorAll('.side-toc-item a').forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const id = link.parentElement.getAttribute('data-target');
                const target = document.getElementById(id);
                if (!target) return;
                const top = target.getBoundingClientRect().top + window.pageYOffset - 96;
                window.scrollTo({ top, behavior: 'smooth' });
                history.replaceState(null, '', `#${id}`);
            });
        });

        nav.querySelector('.side-toc-share').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const url = window.location.href.split('#')[0];
            navigator.clipboard.writeText(url).then(() => {
                btn.classList.add('copied');
                btn.querySelector('span').textContent = 'Link copied';
                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.querySelector('span').textContent = 'Copy link';
                }, 2000);
            });
        });

        return nav;
    }

    // Phones and tablets: a small "On this page" box that opens on tap, placed
    // under the Key takeaways box (or above the first section if a post has none).
    // It lists the main sections (H2s) only, to stay short. Hidden on wide screens,
    // where the side list is shown instead.
    function buildMobileTOC() {
        const h2s = headings.filter((h) => h.tagName === 'H2');
        if (h2s.length < CONFIG.minHeadings) return;
        const box = document.createElement('details');
        box.className = 'mobile-toc';
        let html = '<summary><span>On this page</span><svg class="mobile-toc-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><ol>';
        h2s.forEach((h) => {
            html += `<li><a href="#${h.id}">${h.textContent.trim().replace(/</g, '&lt;')}</a></li>`;
        });
        box.innerHTML = html + '</ol>';
        box.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const id = link.getAttribute('href').slice(1);
                const target = document.getElementById(id);
                box.open = false;
                if (!target) return;
                const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top, behavior: 'smooth' });
                history.replaceState(null, '', `#${id}`);
            });
        });
        const after = content.querySelector('.dc-takeaways');
        if (after) after.insertAdjacentElement('afterend', box);
        else h2s[0].insertAdjacentElement('beforebegin', box);
    }

    // Position: left of the text column; starts level with the article and then
    // sticks below the header; fades out when the article ends (above the footer).
    function place() {
        const wide = window.innerWidth >= CONFIG.minWidth;
        toc.classList.toggle('is-hidden', !wide);
        if (!wide) return;

        const box = content.getBoundingClientRect();
        const firstP = content.querySelector('p') || content;
        const textLeft = firstP.getBoundingClientRect().left;
        const left = Math.max(16, textLeft - CONFIG.gap - CONFIG.tocWidth);
        toc.style.left = `${Math.round(left)}px`;

        // Starts level with the article, then sticks below the header. At the end of
        // the article it stops and scrolls away with the text, so it never covers the
        // author card or the footer.
        const stuckTop = Math.max(CONFIG.topOffset, box.top);
        toc.style.maxHeight = `${Math.round(window.innerHeight - stuckTop - 24)}px`;
        const height = toc.offsetHeight;
        const top = Math.min(stuckTop, box.bottom - height);
        toc.style.top = `${Math.round(top)}px`;
        toc.classList.toggle('is-past', box.bottom < CONFIG.topOffset);
    }

    function update() {
        const line = 120;
        let current = null;
        for (const h of headings) {
            if (h.getBoundingClientRect().top <= line) current = h; else break;
        }
        const activeId = current ? current.id : null;
        let activeH2 = null;
        if (current) {
            activeH2 = current.tagName === 'H2'
                ? current.id
                : (toc.querySelector(`[data-target="${current.id}"]`)?.getAttribute('data-parent') || null);
        }
        toc.querySelectorAll('.side-toc-item').forEach((li) => {
            const id = li.getAttribute('data-target');
            li.classList.toggle('active', id === activeId);
            const a = li.querySelector('a');
            if (id === activeId) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
            li.classList.toggle('in-section', id === activeH2);
            if (li.classList.contains('level-3')) {
                li.classList.toggle('open', li.getAttribute('data-parent') === activeH2);
            }
        });
        keepActiveInView(activeId);
        setFades();
    }

    // Long contents lists scroll inside the sidebar: keep the current section in view
    // as the reader scrolls the article (unless the pointer is over the list, so it
    // never fights someone scrolling the list by hand).
    let lastActive = null;
    function keepActiveInView(activeId) {
        if (activeId === lastActive || toc.matches(':hover')) return;
        if (!activeId) { lastActive = null; toc.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        lastActive = activeId;
        if (toc.scrollHeight <= toc.clientHeight) return;
        const li = toc.querySelector(`[data-target="${activeId}"]`);
        if (!li) return;
        const itemTop = li.offsetTop, itemBottom = itemTop + li.offsetHeight;
        const viewTop = toc.scrollTop, viewBottom = viewTop + toc.clientHeight;
        const margin = 64;
        if (itemTop < viewTop + margin || itemBottom > viewBottom - margin) {
            const target = itemTop - toc.clientHeight / 3;
            toc.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
        }
    }

    // Soft fade at the top or bottom edge when more of the list is hidden there.
    function setFades() {
        const more = toc.scrollHeight > toc.clientHeight + 2;
        toc.classList.toggle('fade-top', more && toc.scrollTop > 2);
        toc.classList.toggle('fade-bottom', more && toc.scrollTop + toc.clientHeight < toc.scrollHeight - 2);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSideTOC);
    } else {
        initSideTOC();
    }
})();
