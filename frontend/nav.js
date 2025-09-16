// frontend/nav.js
function renderNav(active = '') {
  const token = localStorage.getItem('token');
  const el = document.createElement('header');

  el.innerHTML = `
    <style>
      header.nav {
        display:flex;align-items:center;justify-content:space-between;
        padding:14px 18px;background:#fff;
        border-bottom:1px solid #e7e9ef;font-family:system-ui
      }
      .brand{font-weight:700}
      nav a{
        margin-left:12px;text-decoration:none;color:#333;
        padding:8px 10px;border-radius:8px
      }
      nav a.active{background:#e8eefc;color:#1f6feb}
      .btn{
        padding:8px 12px;border-radius:10px;
        border:1px solid #dfe3ea;background:#1f6feb;
        color:#fff;text-decoration:none
      }
      .btn.out{background:#fff;color:#111}
    </style>
    <div class="nav">
      <div class="brand">Inmo</div>
      <nav>
        <a href="index.html"   class="${active==='inicio'?'active':''}">Inicio</a>
        <a href="home.html"    class="${active==='home'?'active':''}">Home</a>
        <a href="comprar.html" class="${active==='comprar'?'active':''}">Comprar</a>
        <a id="agregarLink" href="agregar.html" class="${active==='agregar'?'active':''}">Agregar</a>
        <a id="loginLink" href="login.html" class="${active==='login'?'active':''}">Iniciar sesión</a>
        <a id="logoutLink" href="#" class="btn out" style="display:none">Cerrar sesión</a>
      </nav>
    </div>
  `;
  el.className = 'nav';
  document.body.prepend(el);

  const loginLink  = el.querySelector('#loginLink');
  const logoutLink = el.querySelector('#logoutLink');
  const agregarLink = el.querySelector('#agregarLink');

  if (token) {
    loginLink.style.display = 'none';
    logoutLink.style.display = 'inline-block';

    logoutLink.addEventListener('click', (e)=>{
      e.preventDefault();
      localStorage.removeItem('token');
      location.href='index.html';
    });
  } else {
    agregarLink.addEventListener('click', (e)=>{
      e.preventDefault();
      sessionStorage.setItem('redirectAfterLogin','agregar.html');
      location.href = 'login.html';
    });
  }
}
