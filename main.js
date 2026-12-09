/**
 * AURA MORNING — CONTROLADOR INTERACTIVO Y VALIDACIONES (JAVASCRIPT NATIVO)
 * Autor: Dylan Joniel Cabrera Arias
 */

document.addEventListener("DOMContentLoaded", () => {

  // ============================================================
  // 1. DATASETS DE CATÁLOGO Y SOLICITUDES
  // ============================================================
  const CATALOGO = [
    {
      id: 1,
      nombre: "Desayuno Amanecer Romántico",
      categoria: "romance",
      etiqueta: "Romance & Parejas",
      precio: 1650.00,
      desc: "Bandeja artesanal con flores frescas, croissants rellenos, copa de parfait con yogurt griego y jugo de naranja.",
      img: "img/desayuno-amanecer-romantico.jpg"
    },
    {
      id: 2,
      nombre: "Desayuno Fiesta Cumpleañera",
      categoria: "cumple",
      etiqueta: "Cumpleaños",
      precio: 1450.00,
      desc: "Mini pastel de cumpleaños con velita, sándwich gourmet de pavo y queso gouda, café para colar y tarjeta con dedicatoria.",
      img: "img/desayuno-fiesta-cumpleanera.jpg"
    },
    {
      id: 3,
      nombre: "Desayuno Criollo Tradicional RD",
      categoria: "criollo",
      etiqueta: "Tradicional Dominicano",
      precio: 1150.00,
      desc: "Mangú suave con cebollitas salteadas, queso frito dominicano, salami dorado, huevo y chocolate caliente al estilo criollo.",
      img: "img/desayuno-criollo-tradicional-rd.jpg"
    },
    {
      id: 4,
      nombre: "Desayuno Dulce & Waffles Belgas",
      categoria: "romance",
      etiqueta: "Dulce & Postres",
      precio: 1350.00,
      desc: "Waffles belgas esponjosos con miel pura de maple, frutas de temporada (fresas y kiwi), café latte y nutella.",
      img: "img/desayuno-dulce-waffles-belgas.jpg"
    }
  ];

  let listaPedidos = [
    { id: "AUR-501", cliente: "Lucía Fernández", telefono: "(809) 555-1234", dest: "Carlos Fernández", producto: "Desayuno Dulce & Waffles Belgas", fecha: "2026-12-10", total: 1350.00, estado: "En Preparación" },
    { id: "AUR-502", cliente: "Marcos Peña", telefono: "(829) 555-7788", dest: "Carla Gómez", producto: "Desayuno Fiesta Cumpleañera", fecha: "2026-12-11", total: 1450.00, estado: "Pendiente" },
    { id: "AUR-503", cliente: "Ana Santana", telefono: "(849) 555-9922", dest: "José Santana", producto: "Desayuno Criollo Tradicional RD", fecha: "2026-12-09", total: 1150.00, estado: "Entregado" }
  ];

  let productoActual = CATALOGO[0];

  // ============================================================
  // 2. MENÚ RESPONSIVO Y SCROLL
  // ============================================================
  const btnToggleMenu = document.getElementById("btn-toggle-menu");
  const mainNav = document.getElementById("main-navigation");
  const navLinks = document.querySelectorAll(".nav-link");
  const topHeader = document.getElementById("top-header");

  btnToggleMenu.addEventListener("click", () => {
    const isVisible = mainNav.style.display === "block";
    mainNav.style.display = isVisible ? "none" : "block";
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        mainNav.style.display = "none";
      }
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      topHeader.classList.add("scrolled");
    } else {
      topHeader.classList.remove("scrolled");
    }
  });

  // ============================================================
  // 3. RENDERIZADO Y FILTRADO DEL CATÁLOGO
  // ============================================================
  const gridProductos = document.getElementById("products-container");
  const filterSearchInput = document.getElementById("filter-search-input");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function renderizarCatalogo() {
    gridProductos.innerHTML = "";

    const query = filterSearchInput.value.toLowerCase();
    const activeBtn = document.querySelector(".filter-btn.active");
    const categoria = activeBtn ? activeBtn.dataset.category : "all";

    const filtrados = CATALOGO.filter(p => {
      const matchCat = (categoria === "all" || p.categoria === categoria);
      const matchText = p.nombre.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    if (filtrados.length === 0) {
      gridProductos.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: #64748B;">No se encontraron desayunos con ese filtro.</div>';
      return;
    }

    filtrados.forEach(p => {
      const card = document.createElement("div");
      card.className = "card-product";
      card.dataset.id = p.id;
      card.innerHTML = `
        <div class="card-image-box">
          <span class="card-badge">${p.etiqueta}</span>
          <img src="${p.img}" alt="${p.nombre}">
        </div>
        <div class="card-body">
          <h3 class="card-product-title">${p.nombre}</h3>
          <p class="card-product-desc">${p.desc}</p>
          <div class="card-footer-price">
            <span class="price-value">RD$ ${p.precio.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</span>
            <button type="button" class="btn btn-primary-sm btn-seleccionar" data-id="${p.id}">Seleccionar</button>
          </div>
        </div>
      `;
      gridProductos.appendChild(card);
    });
  }

  filterSearchInput.addEventListener("keyup", renderizarCatalogo);

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderizarCatalogo();
    });
  });

  gridProductos.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-seleccionar");
    if (!btn) return;

    const pId = Number(btn.dataset.id);
    const prod = CATALOGO.find(item => item.id === pId);
    if (prod) {
      productoActual = prod;
      document.getElementById("sp-title").textContent = prod.nombre;
      document.getElementById("sp-price").textContent = `RD$ ${prod.precio.toLocaleString('es-DO', { minimumFractionDigits: 2 })}`;
      document.getElementById("sp-image").src = prod.img;

      const seccionSolicitud = document.getElementById("seccion-solicitud");
      window.scrollTo({
        top: seccionSolicitud.offsetTop - 80,
        behavior: "smooth"
      });

      const banner = document.getElementById("selected-product-box");
      banner.style.boxShadow = "0 0 0 3px #F59E0B";
      setTimeout(() => {
        banner.style.boxShadow = "none";
      }, 450);
    }
  });

  document.getElementById("btn-change-product").addEventListener("click", () => {
    const seccionCatalogo = document.getElementById("seccion-catalogo");
    window.scrollTo({
      top: seccionCatalogo.offsetTop - 80,
      behavior: "smooth"
    });
  });

  // ============================================================
  // 4. VALIDACIONES DE FORMULARIO
  // ============================================================
  const inputFecha = document.getElementById("txt-fecha-entrega");
  const inputMensaje = document.getElementById("txt-mensaje");
  const charCounter = document.getElementById("msg-char-counter");
  const inputTelefono = document.getElementById("txt-cliente-telefono");
  const inputClienteNombre = document.getElementById("txt-cliente-nombre");
  const inputCorreo = document.getElementById("txt-cliente-correo");
  const inputDestNombre = document.getElementById("txt-destinatario-nombre");
  const formOrder = document.getElementById("form-breakfast-order");

  function configurarFechaMinima() {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    const minDateStr = manana.toISOString().split("T")[0];
    inputFecha.min = minDateStr;
    inputFecha.value = minDateStr;
  }
  configurarFechaMinima();

  inputMensaje.addEventListener("input", () => {
    const len = inputMensaje.value.length;
    charCounter.textContent = `${len} / 500`;
    charCounter.style.color = len >= 480 ? "var(--danger-color)" : "var(--slate-500)";
  });

  inputTelefono.addEventListener("input", () => {
    let numbers = inputTelefono.value.replace(/\D/g, "");
    if (numbers.length > 10) numbers = numbers.substring(0, 10);

    let formatted = "";
    if (numbers.length > 0) formatted += "(" + numbers.substring(0, 3);
    if (numbers.length >= 4) formatted += ") " + numbers.substring(3, 6);
    if (numbers.length >= 7) formatted += "-" + numbers.substring(6, 10);

    inputTelefono.value = formatted;
  });

  function validarNombre(inputEl, feedId, mensaje) {
    const feedEl = document.getElementById(feedId);
    const val = inputEl.value.trim();

    if (val.length < 3) {
      inputEl.classList.remove("input-valid");
      inputEl.classList.add("input-invalid");
      feedEl.textContent = mensaje;
      feedEl.style.display = "block";
      return false;
    } else {
      inputEl.classList.remove("input-invalid");
      inputEl.classList.add("input-valid");
      feedEl.style.display = "none";
      return true;
    }
  }

  function validarTelefono() {
    const feedEl = document.getElementById("feed-cliente-telefono");
    const cleanNumbers = inputTelefono.value.replace(/\D/g, "");
    const codigosValidos = ["809", "829", "849"];
    const tieneCodigoValido = codigosValidos.some(c => cleanNumbers.startsWith(c));

    if (cleanNumbers.length !== 10 || !tieneCodigoValido) {
      inputTelefono.classList.remove("input-valid");
      inputTelefono.classList.add("input-invalid");
      feedEl.textContent = "Ingrese un número de 10 dígitos válido de República Dominicana (809, 829 o 849).";
      feedEl.style.display = "block";
      return false;
    } else {
      inputTelefono.classList.remove("input-invalid");
      inputTelefono.classList.add("input-valid");
      feedEl.style.display = "none";
      return true;
    }
  }

  function validarCorreo() {
    const feedEl = document.getElementById("feed-cliente-correo");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const val = inputCorreo.value.trim();

    if (!emailPattern.test(val)) {
      inputCorreo.classList.remove("input-valid");
      inputCorreo.classList.add("input-invalid");
      feedEl.textContent = "Ingrese una dirección de correo electrónico válida (ejemplo@dominio.com).";
      feedEl.style.display = "block";
      return false;
    } else {
      inputCorreo.classList.remove("input-invalid");
      inputCorreo.classList.add("input-valid");
      feedEl.style.display = "none";
      return true;
    }
  }

  function validarFechaEntrega() {
    const feedEl = document.getElementById("feed-fecha-entrega");
    const val = inputFecha.value;
    const minVal = inputFecha.min;

    if (!val || val < minVal) {
      inputFecha.classList.remove("input-valid");
      inputFecha.classList.add("input-invalid");
      feedEl.textContent = "La fecha debe ser a partir de mañana (mínimo 24 horas de antelación).";
      feedEl.style.display = "block";
      return false;
    } else {
      inputFecha.classList.remove("input-invalid");
      inputFecha.classList.add("input-valid");
      feedEl.style.display = "none";
      return true;
    }
  }

  inputClienteNombre.addEventListener("blur", () => {
    validarNombre(inputClienteNombre, "feed-cliente-nombre", "El nombre del cliente es obligatorio (mínimo 3 caracteres).");
  });
  inputTelefono.addEventListener("blur", validarTelefono);
  inputCorreo.addEventListener("blur", validarCorreo);
  inputDestNombre.addEventListener("blur", () => {
    validarNombre(inputDestNombre, "feed-destinatario-nombre", "El nombre de quien recibe es obligatorio.");
  });
  inputFecha.addEventListener("change", validarFechaEntrega);

  const modalConfirmacion = document.getElementById("modal-confirmacion");

  formOrder.addEventListener("submit", (e) => {
    e.preventDefault();

    const okNombreCli = validarNombre(inputClienteNombre, "feed-cliente-nombre", "El nombre del cliente es obligatorio.");
    const okTel = validarTelefono();
    const okCorreo = validarCorreo();
    const okNombreDest = validarNombre(inputDestNombre, "feed-destinatario-nombre", "El nombre de quien recibe es obligatorio.");
    const okFecha = validarFechaEntrega();

    if (!(okNombreCli && okTel && okCorreo && okNombreDest && okFecha)) {
      const firstInvalid = formOrder.querySelector(".input-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const pedidoId = `AUR-${Math.floor(100 + Math.random() * 900)}`;
    const nuevoPedido = {
      id: pedidoId,
      cliente: inputClienteNombre.value.trim(),
      telefono: inputTelefono.value.trim(),
      correo: inputCorreo.value.trim(),
      dest: inputDestNombre.value.trim(),
      fecha: inputFecha.value,
      ocasion: document.getElementById("sel-ocasion").value,
      producto: productoActual.nombre,
      total: productoActual.precio,
      estado: "Pendiente"
    };

    listaPedidos.unshift(nuevoPedido);
    renderizarTablaAdmin(listaPedidos);

    document.getElementById("modal-order-summary").innerHTML = `
      <div class="summary-row">
        <span class="sum-label">Número de Pedido:</span>
        <span class="sum-val" style="font-family: monospace; color: var(--primary-amber); font-weight:700;">${nuevoPedido.id}</span>
      </div>
      <div class="summary-row">
        <span class="sum-label">Desayuno:</span>
        <span class="sum-val">${nuevoPedido.producto}</span>
      </div>
      <div class="summary-row">
        <span class="sum-label">Destinatario:</span>
        <span class="sum-val">${nuevoPedido.dest}</span>
      </div>
      <div class="summary-row">
        <span class="sum-label">Fecha de Entrega:</span>
        <span class="sum-val">${nuevoPedido.fecha}</span>
      </div>
      <div class="summary-row">
        <span class="sum-label">Ocasión:</span>
        <span class="sum-val">${nuevoPedido.ocasion}</span>
      </div>
      <div class="summary-row sum-total">
        <span class="sum-label">Monto a Liquidar:</span>
        <span class="sum-val">RD$ ${nuevoPedido.total.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</span>
      </div>
    `;

    modalConfirmacion.style.display = "flex";
  });

  function limpiarEstadoFormulario() {
    formOrder.reset();
    formOrder.querySelectorAll("input, select, textarea").forEach(el => {
      el.classList.remove("input-valid", "input-invalid");
    });
    formOrder.querySelectorAll(".feedback-message").forEach(el => {
      el.style.display = "none";
    });
    charCounter.textContent = "0 / 500";
    configurarFechaMinima();
  }

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    modalConfirmacion.style.display = "none";
    limpiarEstadoFormulario();
  });

  document.getElementById("btn-reset-form").addEventListener("click", limpiarEstadoFormulario);

  // ============================================================
  // 5. TABLA DE CONSULTAS & GESTIÓN ADMIN
  // ============================================================
  const tbodyPedidos = document.getElementById("tbody-pedidos");
  const searchTableInput = document.getElementById("search-table-input");
  const selectStatusFilter = document.getElementById("select-status-filter");

  function renderizarTablaAdmin(datos) {
    tbodyPedidos.innerHTML = "";

    if (datos.length === 0) {
      tbodyPedidos.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 20px; color:#64748B;">No hay pedidos que coincidan con la búsqueda.</td></tr>';
      return;
    }

    datos.forEach(p => {
      let badgeClass = "badge-pendiente";
      if (p.estado === "En Preparación") badgeClass = "badge-en-preparacion";
      if (p.estado === "Entregado") badgeClass = "badge-entregado";

      const tr = document.createElement("tr");
      tr.dataset.id = p.id;
      tr.innerHTML = `
        <td><strong>${p.id}</strong></td>
        <td>${p.cliente}<br><small style="color:#64748B;">${p.telefono}</small></td>
        <td>${p.dest}</td>
        <td>${p.producto}</td>
        <td>${p.fecha}</td>
        <td><strong>RD$ ${p.total.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</strong></td>
        <td><span class="badge-status ${badgeClass}">${p.estado}</span></td>
        <td>
          <button type="button" class="btn btn-outline btn-sm btn-cambiar-estado" data-id="${p.id}">Avanzar Estado</button>
        </td>
      `;
      tbodyPedidos.appendChild(tr);
    });
  }

  function filtrarTabla() {
    const query = searchTableInput.value.toLowerCase();
    const filtroEstado = selectStatusFilter.value;

    const filtrados = listaPedidos.filter(p => {
      const matchText = p.cliente.toLowerCase().includes(query) || p.dest.toLowerCase().includes(query) || p.id.toLowerCase().includes(query);
      const matchEstado = (filtroEstado === "all" || p.estado === filtroEstado);
      return matchText && matchEstado;
    });

    renderizarTablaAdmin(filtrados);
  }

  searchTableInput.addEventListener("keyup", filtrarTabla);
  selectStatusFilter.addEventListener("change", filtrarTabla);

  tbodyPedidos.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-cambiar-estado");
    if (!btn) return;

    const pId = btn.dataset.id;
    const ped = listaPedidos.find(item => item.id === pId);
    if (!ped) return;

    const cicloEstados = ["Pendiente", "En Preparación", "Entregado"];
    const nextIdx = (cicloEstados.indexOf(ped.estado) + 1) % cicloEstados.length;
    ped.estado = cicloEstados[nextIdx];

    filtrarTabla();
  });

  renderizarCatalogo();
  renderizarTablaAdmin(listaPedidos);

});