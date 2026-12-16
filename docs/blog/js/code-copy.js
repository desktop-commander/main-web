/**
 * Copy buttons for code blocks in blog posts (<div class="dc-code">).
 * Copies the block's text and shows "Copied" for two seconds.
 */
(function () {
    'use strict';
    document.addEventListener('click', function (e) {
        const btn = e.target.closest('.dc-code-copy');
        if (!btn) return;
        const code = btn.closest('.dc-code')?.querySelector('pre code');
        if (!code) return;
        navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () {
            btn.textContent = 'Copied';
            btn.classList.add('copied');
            setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
        });
    });
})();
