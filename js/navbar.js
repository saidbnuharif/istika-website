document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  if (!header) return;
  header.innerHTML = `
    <header class="header">
      <div class="nav-wrap">
        <a href="index.html#home" class="logo brand-logo" aria-label="ISTIKA Home">
          <img src="images/logo.png" alt="ISTIKA" class="brand-symbol">
          <span class="brand-name">ISTIKA</span>
        </a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          <a href="index.html#home">Home</a>
          <a href="index.html#founder">About</a>
          <a href="index.html#why-istika">Why ISTIKA</a>
          <a href="products.html">Products</a>
          <a href="projects.html">Projects</a>
          <a href="review.html">Customer Reviews</a>
          <a href="estimate.html">Estimate</a>
          <a href="csr.html">CSR</a>
          <a href="contact.html">Contact</a>
          <a href="index.html#faq">FAQ</a>
        </nav>
        <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span>
        </button>
      </div>
      <div class="mobile-menu" id="mobileMenu">
        <nav aria-label="Mobile navigation">
          <a href="index.html#home">Home</a>
          <a href="index.html#founder">About</a>
          <a href="index.html#why-istika">Why ISTIKA</a>
          <a href="products.html">Products</a>
          <a href="projects.html">Projects</a>
          <a href="review.html">Customer Reviews</a>
          <a href="estimate.html">Estimate</a>
          <a href="csr.html">CSR</a>
          <a href="contact.html">Contact</a>
          <a href="index.html#faq">FAQ</a>
        </nav>
      </div>
    </header>`;
  const current = window.location.pathname.split('/').pop() || 'index.html';
  header.querySelectorAll('a').forEach(a => {
    const href=(a.getAttribute('href')||'').split('#')[0] || 'index.html';
    if (href===current) a.classList.add('active');
  });
  const btn=document.getElementById('menuBtn'), menu=document.getElementById('mobileMenu');
  if(!btn||!menu) return;
  const close=()=>{menu.classList.remove('open');btn.classList.remove('active');btn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');};
  btn.addEventListener('click',()=>{const open=!menu.classList.contains('open');menu.classList.toggle('open',open);btn.classList.toggle('active',open);btn.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  window.addEventListener('resize',()=>{if(window.innerWidth>768) close();});
});
