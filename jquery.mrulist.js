/* Compatibility entry point. The implementation is in mrulist.js. */
(function (root) {
    'use strict';

    if (typeof module === 'object' && module.exports) {
        module.exports = require('./mrulist.js');
        return;
    }

    if (root.MRUList) {
        return;
    }

    var document = root.document;
    var current = document.currentScript;
    var script = document.createElement('script');
    script.src = new URL('./mrulist.js', current && current.src || document.baseURI).href;
    if (current) {
        script.nonce = current.nonce;
        if (current.crossOrigin !== null) script.crossOrigin = current.crossOrigin;
        if (current.referrerPolicy) script.referrerPolicy = current.referrerPolicy;
    }

    // An ordinary script tag must expose the API before the next inline script.
    if (current && !current.async && !current.defer && document.readyState === 'loading') {
        document.write(script.outerHTML);
    } else {
        document.head.appendChild(script);
    }
})(typeof window === 'undefined' ? globalThis : window);
