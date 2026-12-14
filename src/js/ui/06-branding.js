
/* Main Boingz Hub mark */
function ichMark(opts){
  opts=opts||{};

  return '<svg viewBox="0 0 100 100" role="img" aria-label="'
    +esc(opts.label||'Boingz Hub')
    +'" xmlns="http://www.w3.org/2000/svg">'
    +'<path fill="#fff" d="'
    +'M10 8 L10 92 L45 70 L31 59 L23 64 L23 37 '
    +'L91 77 Q95 80 99 75 L99 8 L63 25 L77 34 '
    +'L85 29 L85 49 L99 57 L99 8 L'
    +'"/>'
    +'<path fill="#fff" d="M10 8 L99 57 L99 75 Q97 81 91 77 L23 37 L23 64 L45 70 L31 59 L10 92 Z"/>'
    +'<path fill="#fff" d="M63 25 L99 8 L99 57 L85 49 L85 29 L77 34 Z"/>'
    +'</svg>';
}

/* Boingz Hub outlined favicon */
const ICH_FAVICON='data:image/svg+xml,'+encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
  +'<rect x="4" y="4" width="92" height="92" rx="17"'
  +' fill="none" stroke="#fff" stroke-width="2.8"/>'
  +'<g fill="none" stroke="#fff" stroke-width="3.2"'
  +' stroke-linecap="square" stroke-linejoin="miter">'
  +'<path d="M23 26 L23 75 L43 63 L34 56 L29 59 L29 39"/>'
  +'<path d="M29 39 L79 69 Q82 71 82 67 L82 26 L61 38 L70 44 L76 40 L76 54"/>'
  +'<path d="M23 75 L43 63"/>'
  +'</g>'
  +'</svg>'
);
