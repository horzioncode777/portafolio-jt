const fs=require('node:fs');
const path=require('node:path');
const boot=fs.readFileSync(path.join(__dirname,'../public/site-loader.js'),'utf8');
module.exports=html=>html
 .replace('</head>',`<link rel="preload" as="image" href="assets/jt-brand-logo.png"><style>
.site-loader{display:none}
.site-is-loading .site-loader{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;background:radial-gradient(ellipse at 45% 40%,#5e2a8c38,transparent 55%),radial-gradient(ellipse at 65% 65%,#1d66902b,transparent 50%),#080d1d;animation:site-loader-fade 1s both}
.site-loader img{width:min(310px,65vw);height:auto;filter:drop-shadow(0 0 28px #8d59e83b);animation:site-loader-logo .8s ease-out both}
.site-loader-line{width:115px;height:2px;border-radius:9px;overflow:hidden;background:#c4b2ed20}
.site-loader-line::after{content:'';display:block;width:100%;height:100%;transform-origin:left;background:linear-gradient(90deg,#bb7cff,#6bd5ff);animation:site-loader-progress .9s ease-out both}
.site-transition-loading .site-loader{animation:site-transition-fade .35s ease-in-out both}
.site-transition-loading .site-loader img{animation:site-transition-logo .14s ease-out both}
.site-transition-loading .site-loader-line::after{animation-duration:.3s}
@keyframes site-transition-fade{0%,60%{opacity:1}100%{opacity:0}}
@keyframes site-transition-logo{from{opacity:.6;transform:scale(.99)}to{opacity:1;transform:scale(1)}}
@keyframes site-loader-fade{0%,85%{opacity:1}100%{opacity:0}}
@keyframes site-loader-logo{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes site-loader-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){.site-is-loading .site-loader,.site-loader img,.site-loader-line::after{animation:none}}
</style><script>${boot}</script></head>`)
 .replace(/(<body\b[^>]*>)/,`$1<div class="site-loader" role="status" aria-label="Cargando portafolio"><img src="assets/jt-brand-logo.png" alt="Juan Torres" width="1535" height="1024" fetchpriority="high"><span class="site-loader-line" aria-hidden="true"></span></div>`);
