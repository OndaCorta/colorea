/* ===========================================
   Colorea en la Biblio - App
   Sala Infantil · Biblioteca Pública del Maule
   =========================================== */
(() => {
  'use strict';

  // ---------- Utilidades ----------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const paletaColores = [
    '#FF6B6B', '#FF9E7A', '#FFB347', '#FFD93D', '#FFF275',
    '#B8E986', '#6BCB77', '#34A853', '#4ECDC4', '#45B7D1',
    '#5B9BD5', '#6C7CE0', '#9B7ED9', '#D08BE0', '#F4A6C8',
    '#FFB6C1', '#F5D0A9', '#C69C6D', '#8B5A2B', '#6B6B6B',
    '#3B3B3B', '#FFFFFF'
  ];

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function svgToDataUrl(svg) {
    // Safari/iOS necesita ancho y alto explícitos para cargar SVG como imagen
    const conTamano = svg.replace(/<svg\b([^>]*)>/i, (match, attrs) => {
      if (/\bwidth\s*=/.test(attrs) && /\bheight\s*=/.test(attrs)) return match;
      return '<svg' + attrs + ' width="800" height="800">';
    });
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(conTamano);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function downloadCanvas(canvas, nombre, bg = '#ffffff') {
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    const a = document.createElement('a');
    a.download = nombre;
    a.href = out.toDataURL('image/png');
    a.click();
  }

  function downloadDataUrl(dataUrl, nombre) {
    const a = document.createElement('a');
    a.download = nombre;
    a.href = dataUrl;
    a.click();
  }

  // Quita los márgenes blancos para que el dibujo aproveche toda la hoja
  function recortarBlanco(img) {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        const i = (y * c.width + x) * 4;
        if (d[i] < 245 || d[i + 1] < 245 || d[i + 2] < 245) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < 0) return c;
    const r = document.createElement('canvas');
    r.width = x1 - x0 + 1; r.height = y1 - y0 + 1;
    r.getContext('2d').drawImage(c, x0, y0, r.width, r.height, 0, 0, r.width, r.height);
    return r;
  }

  // Imprime en tamaño carta, vertical u horizontal según la forma del dibujo
  async function printImage(dataUrl, titulo, ventana) {
    const w = ventana || window.open('', '_blank');
    if (!w) { alert('Permite las ventanas emergentes para imprimir.'); return; }
    const recorte = recortarBlanco(await loadImage(dataUrl));
    const horizontal = recorte.width > recorte.height;
    const ancho = horizontal ? 259 : 195;
    const alto = horizontal ? 195 : 258;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${titulo}</title>
      <style>@page{size:letter ${horizontal ? 'landscape' : 'portrait'};margin:10mm}
      html,body{margin:0;padding:0;background:#fff}
      img{display:block;margin:0 auto;width:${ancho}mm;height:${alto}mm;object-fit:contain}</style></head>
      <body><img src="${recorte.toDataURL('image/png')}" alt="${titulo}" onload="window.print();setTimeout(()=>window.close(),300)"></body></html>`);
    w.document.close();
  }

  function printCanvas(canvas, titulo) {
    const out = document.createElement('canvas');
    out.width = canvas.width; out.height = canvas.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    printImage(out.toDataURL('image/png'), titulo);
  }

  // ---------- Tabs ----------
  const tabs = $$('.tab[data-tab]');
  const panels = $$('.panel[data-panel]');

  function irATab(nombre) {
    tabs.forEach(t => {
      const activo = t.dataset.tab === nombre;
      t.classList.toggle('activo', activo);
      t.setAttribute('aria-selected', activo ? 'true' : 'false');
      t.tabIndex = activo ? 0 : -1;
    });
    panels.forEach(p => {
      const activo = p.dataset.panel === nombre;
      p.classList.toggle('activo', activo);
      p.hidden = !activo;
    });
    const nav = $('.navegacion');
    if (nav) {
      const top = nav.getBoundingClientRect().top + window.scrollY - 8;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    }
    if (nombre === 'colorear') asegurarColoringListo();
    if (nombre === 'libre') asegurarLibreListo();
    if (nombre === 'nombre') asegurarNombreListo();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => irATab(tab.dataset.tab));
    tab.addEventListener('keydown', (e) => {
      let idx = i;
      if (e.key === 'ArrowRight') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (i - 1 + tabs.length) % tabs.length;
      else return;
      e.preventDefault();
      tabs[idx].focus();
      irATab(tabs[idx].dataset.tab);
    });
  });

  // ---------- Galería ----------
  const galeriaGrid = $('#galeria-grid');
  const filtros = $$('.filtro[data-filtro]');
  let filtroActual = 'todos';

  function etiquetaCategoria(cat) {
    const map = { animales: 'Animales', naturaleza: 'Naturaleza', maule: 'Mi Maule', lectura: 'Lectura', fantasia: 'Fantasía' };
    return map[cat] || cat;
  }

  function renderGaleria() {
    const items = filtroActual === 'todos' ? DIBUJOS : DIBUJOS.filter(d => d.categoria === filtroActual);
    galeriaGrid.innerHTML = items.map(d => `
      <article class="tarjeta-dibujo" data-id="${d.id}">
        <div class="tarjeta-preview" data-accion="pintar" data-id="${d.id}" role="button" tabindex="0" aria-label="Pintar ${d.nombre}">
          <span class="tarjeta-badge">${d.emoji} ${etiquetaCategoria(d.categoria)}</span>
          ${d.dataUrl ? `<img src="${d.dataUrl}" alt="${d.nombre}">` : d.svg}
        </div>
        <div class="tarjeta-cuerpo">
          <h3 class="tarjeta-nombre">${d.nombre}</h3>
          <div class="tarjeta-acciones">
            <button class="btn-chico btn-chico-primario" data-accion="pintar" data-id="${d.id}">🎨 Pintar</button>
            <button class="btn-chico" data-accion="imprimir" data-id="${d.id}">🖨 Imprimir</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => b.classList.toggle('activo', b === btn));
      filtroActual = btn.dataset.filtro;
      renderGaleria();
    });
  });

  galeriaGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion]');
    if (!btn) return;
    const dibujo = DIBUJOS.find(d => d.id === btn.dataset.id);
    if (!dibujo) return;
    if (btn.dataset.accion === 'pintar') {
      cargarDibujoEnLienzo(dibujo);
      irATab('colorear');
    } else if (btn.dataset.accion === 'imprimir') {
      imprimirDibujo(dibujo);
    }
  });

  galeriaGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const btn = e.target.closest('[data-accion="pintar"]');
    if (!btn) return;
    e.preventDefault();
    const dibujo = DIBUJOS.find(d => d.id === btn.dataset.id);
    if (dibujo) { cargarDibujoEnLienzo(dibujo); irATab('colorear'); }
  });

  async function imprimirDibujo(dibujo) {
    const ventana = window.open('', '_blank');
    const dataUrl = dibujo.svg
      ? await svgToPngDataUrl(dibujo.svg, 1600)
      : await imageToPngDataUrl(dibujo.dataUrl, 1600);
    printImage(dataUrl, dibujo.nombre + ' - Colorea en la Biblio', ventana);
  }

  async function imageToPngDataUrl(src, size) {
    const img = await loadImage(src);
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    dibujarImagenCentrada(ctx, img, size, size);
    return c.toDataURL('image/png');
  }

  async function svgToPngDataUrl(svg, size) {
    return imageToPngDataUrl(svgToDataUrl(svg), size);
  }

  // ---------- Motor de colorear (dos capas) ----------
  const canvasPintura = $('#canvas-pintura');
  const ctxPintura = canvasPintura.getContext('2d', { willReadFrequently: true });

  // Crear capa de líneas encima
  const canvasLineas = document.createElement('canvas');
  canvasLineas.width = canvasPintura.width;
  canvasLineas.height = canvasPintura.height;
  canvasLineas.style.position = 'absolute';
  canvasLineas.style.left = '0';
  canvasLineas.style.top = '0';
  canvasLineas.style.width = '100%';
  canvasLineas.style.height = '100%';
  canvasLineas.style.pointerEvents = 'none';
  canvasLineas.style.background = 'transparent'; // el CSS del marco pone fondo blanco y tapaba el color
  canvasLineas.style.borderRadius = '8px';
  canvasLineas.setAttribute('aria-hidden', 'true');
  const ctxLineas = canvasLineas.getContext('2d');

  const lienzoStack = document.createElement('div');
  lienzoStack.style.position = 'relative';
  lienzoStack.style.width = '100%';
  lienzoStack.style.lineHeight = '0';
  canvasPintura.parentNode.insertBefore(lienzoStack, canvasPintura);
  lienzoStack.appendChild(canvasPintura);
  lienzoStack.appendChild(canvasLineas);
  canvasPintura.style.display = 'block';
  canvasPintura.style.width = '100%';
  canvasPintura.style.height = 'auto';

  let dibujoActual = null;
  let herramientaActual = 'cubo';
  let colorActual = paletaColores[0];
  let grosorActual = 10;
  let pintando = false;
  let undoStack = [];
  const UNDO_MAX = 20;

  function asegurarColoringListo() {
    if (dibujoActual || !DIBUJOS.length) return;
    cargarDibujoEnLienzo(DIBUJOS[0]);
  }

  async function cargarDibujoEnLienzo(dibujo) {
    if (dibujo.dataUrl && !dibujo.svg) {
      await cargarDibujoDesdeDataUrl(dibujo);
      return;
    }
    dibujoActual = dibujo;
    $('#colorear-nombre-dibujo').textContent = 'Estás pintando: ' + dibujo.nombre + '. Toca una parte para rellenarla de color.';
    try {
      await renderLineArt(dibujo.svg);
      limpiarColor(false);
      undoStack = [];
      pushUndo();
    } catch (err) {
      console.error('No se pudo preparar el dibujo:', err);
      alert('No se pudo cargar este dibujo. Prueba con otro o recarga la página.');
    }
  }

  function dibujarImagenCentrada(ctx, img, w, h) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.min(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function hacerLineasTransparentes() {
    const imgData = ctxLineas.getImageData(0, 0, canvasLineas.width, canvasLineas.height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
      const lum = r * 0.299 + g * 0.587 + b * 0.114;
      if (lum > 210 || a < 10) {
        d[i + 3] = 0;
      } else {
        const alpha = clamp(Math.round((255 - lum) * 1.5), 60, 255);
        d[i] = 35; d[i + 1] = 35; d[i + 2] = 35; d[i + 3] = alpha;
      }
    }
    ctxLineas.putImageData(imgData, 0, 0);
  }

  async function renderLineArt(svgString) {
    const img = await loadImage(svgToDataUrl(svgString));
    ctxLineas.clearRect(0, 0, canvasLineas.width, canvasLineas.height);
    dibujarImagenCentrada(ctxLineas, img, canvasLineas.width, canvasLineas.height);
    hacerLineasTransparentes();
    ctxPintura.fillStyle = '#ffffff';
    ctxPintura.fillRect(0, 0, canvasPintura.width, canvasPintura.height);
  }

  function limpiarColor(guardarUndo = true) {
    ctxPintura.fillStyle = '#ffffff';
    ctxPintura.fillRect(0, 0, canvasPintura.width, canvasPintura.height);
    if (guardarUndo) pushUndo();
  }

  function pushUndo() {
    try {
      if (undoStack.length >= UNDO_MAX) undoStack.shift();
      undoStack.push(ctxPintura.getImageData(0, 0, canvasPintura.width, canvasPintura.height));
    } catch (e) { /* ignore */ }
  }

  function deshacer() {
    if (undoStack.length <= 1) return;
    undoStack.pop();
    const prev = undoStack[undoStack.length - 1];
    ctxPintura.putImageData(prev, 0, 0);
  }

  function getCanvasPos(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const point = e.touches ? e.touches[0] : e;
    return {
      x: Math.floor((point.clientX - rect.left) * scaleX),
      y: Math.floor((point.clientY - rect.top) * scaleY)
    };
  }

  function floodFill(startX, startY, fillHex) {
    try {
      return floodFillInterno(startX, startY, fillHex);
    } catch (err) {
      // Respaldo si el navegador impide leer píxeles del lienzo
      console.error('Relleno alternativo:', err);
      ctxPintura.save();
      ctxPintura.fillStyle = fillHex;
      ctxPintura.beginPath();
      ctxPintura.arc(startX, startY, 45, 0, Math.PI * 2);
      ctxPintura.fill();
      ctxPintura.restore();
      return true;
    }
  }

  function floodFillInterno(startX, startY, fillHex) {
    const w = canvasPintura.width;
    const h = canvasPintura.height;
    if (startX < 0 || startY < 0 || startX >= w || startY >= h) return;

    const img = ctxPintura.getImageData(0, 0, w, h);
    const data = img.data;
    const lineImg = ctxLineas.getImageData(0, 0, w, h).data;
    const fill = hexToRgb(fillHex);

    function esLinea(idx) {
      const lum = lineImg[idx] * 0.299 + lineImg[idx + 1] * 0.587 + lineImg[idx + 2] * 0.114;
      return lineImg[idx + 3] > 60 && lum < 140;
    }

    // Si el toque cayó justo sobre una línea, buscar el área de al lado
    let sx = startX, sy = startY;
    if (esLinea((startY * w + startX) * 4)) {
      let encontrado = false;
      for (let radio = 3; radio <= 24 && !encontrado; radio += 3) {
        for (let dy = -radio; dy <= radio && !encontrado; dy += 2) {
          for (let dx = -radio; dx <= radio; dx += 2) {
            const nx = startX + dx, ny = startY + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            if (!esLinea((ny * w + nx) * 4)) { sx = nx; sy = ny; encontrado = true; break; }
          }
        }
      }
    }

    const startIdx = (sy * w + sx) * 4;
    const startR = data[startIdx], startG = data[startIdx + 1], startB = data[startIdx + 2];
    if (Math.abs(startR - fill.r) < 10 && Math.abs(startG - fill.g) < 10 && Math.abs(startB - fill.b) < 10) return;

    const visited = new Uint8Array(w * h);
    const stack = [sx, sy];
    const tolerance = 40;
    const lineTol = 140;

    function matches(idx) {
      const lr = lineImg[idx], lg = lineImg[idx + 1], lb = lineImg[idx + 2], la = lineImg[idx + 3];
      const lum = (lr * 0.299 + lg * 0.587 + lb * 0.114);
      if (la > 60 && lum < lineTol) return false; // es borde de línea
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      return Math.abs(r - startR) <= tolerance && Math.abs(g - startG) <= tolerance && Math.abs(b - startB) <= tolerance;
    }

    while (stack.length) {
      const y = stack.pop();
      const x = stack.pop();
      let currentY = y;
      let currentIdx = (currentY * w + x) * 4;
      while (currentY >= 0 && !visited[currentY * w + x] && matches(currentIdx)) {
        currentY--;
        currentIdx -= w * 4;
      }
      currentY++;
      currentIdx += w * 4;
      let spanLeft = false;
      let spanRight = false;
      while (currentY < h && !visited[currentY * w + x] && matches(currentIdx)) {
        visited[currentY * w + x] = 1;
        data[currentIdx] = fill.r;
        data[currentIdx + 1] = fill.g;
        data[currentIdx + 2] = fill.b;
        data[currentIdx + 3] = 255;

        if (x > 0) {
          if (!visited[currentY * w + (x - 1)] && matches(currentIdx - 4)) {
            if (!spanLeft) { stack.push(x - 1, currentY); spanLeft = true; }
          } else spanLeft = false;
        }
        if (x < w - 1) {
          if (!visited[currentY * w + (x + 1)] && matches(currentIdx + 4)) {
            if (!spanRight) { stack.push(x + 1, currentY); spanRight = true; }
          } else spanRight = false;
        }
        currentY++;
        currentIdx += w * 4;
      }
    }

    ctxPintura.putImageData(img, 0, 0);
    return true;
  }

  // ---------- Interacción colorear ----------
  function pintarEn(pos, prevPos) {
    ctxPintura.save();
    ctxPintura.lineCap = 'round';
    ctxPintura.lineJoin = 'round';
    ctxPintura.lineWidth = grosorActual;
    ctxPintura.globalCompositeOperation = 'source-over';
    ctxPintura.strokeStyle = herramientaActual === 'goma' ? '#ffffff' : colorActual;
    ctxPintura.beginPath();
    if (prevPos) {
      ctxPintura.moveTo(prevPos.x, prevPos.y);
      ctxPintura.lineTo(pos.x, pos.y);
    } else {
      ctxPintura.moveTo(pos.x, pos.y);
      ctxPintura.lineTo(pos.x + 0.1, pos.y + 0.1);
    }
    ctxPintura.stroke();
    ctxPintura.restore();
  }

  let ultimoPos = null;

  function pointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    const pos = getCanvasPos(e, canvasPintura);
    if (herramientaActual === 'cubo') {
      if (floodFill(pos.x, pos.y, colorActual)) pushUndo();
      return;
    }
    pintando = true;
    ultimoPos = pos;
    pintarEn(pos, null);
    try { canvasPintura.setPointerCapture && canvasPintura.setPointerCapture(e.pointerId); } catch (err) {}
  }

  function pointerMove(e) {
    if (!pintando) return;
    const pos = getCanvasPos(e, canvasPintura);
    pintarEn(pos, ultimoPos);
    ultimoPos = pos;
  }

  function pointerUp() {
    if (!pintando) return;
    pintando = false;
    ultimoPos = null;
    pushUndo();
  }

  canvasPintura.addEventListener('pointerdown', pointerDown);
  canvasPintura.addEventListener('pointermove', pointerMove);
  canvasPintura.addEventListener('pointerup', pointerUp);
  canvasPintura.addEventListener('pointerleave', pointerUp);
  canvasPintura.addEventListener('pointercancel', pointerUp);
  canvasPintura.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  canvasPintura.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  $$('.btn-herramienta[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      herramientaActual = btn.dataset.tool;
      $$('.btn-herramienta[data-tool]').forEach(b => {
        b.classList.toggle('activo', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      const ayuda = $('#lienzo-ayuda');
      if (herramientaActual === 'cubo') ayuda.textContent = 'Toca una parte del dibujo para rellenarla de color.';
      else if (herramientaActual === 'pincel') ayuda.textContent = 'Arrastra para pintar con el pincel.';
      else ayuda.textContent = 'Arrastra para borrar el color y volver al blanco.';
      canvasPintura.style.cursor = herramientaActual === 'cubo' ? 'pointer' : 'crosshair';
    });
  });

  function construirPaleta(contenedorId, inputId, muestraId, onPick) {
    const cont = $(contenedorId);
    cont.innerHTML = paletaColores.map((c, i) =>
      `<button class="color-swatch ${i === 0 ? 'activo' : ''}" data-color="${c}" style="background:${c}" title="${c}" aria-label="Color ${c}" aria-pressed="${i === 0 ? 'true' : 'false'}"></button>`
    ).join('');
    cont.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-swatch');
      if (!btn) return;
      cont.querySelectorAll('.color-swatch').forEach(b => {
        b.classList.toggle('activo', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      onPick(btn.dataset.color);
      if (muestraId) $(muestraId).style.background = btn.dataset.color;
    });
    const input = $(inputId);
    if (input) {
      input.addEventListener('input', (e) => {
        onPick(e.target.value);
        cont.querySelectorAll('.color-swatch').forEach(b => {
          b.classList.remove('activo');
          b.setAttribute('aria-pressed', 'false');
        });
        if (muestraId) $(muestraId).style.background = e.target.value;
      });
    }
  }

  construirPaleta('#paleta', '#color-picker', '#color-propio-muestra', (c) => { colorActual = c; });
  $('#color-propio-muestra').style.background = colorActual;
  $('#grosor').addEventListener('input', (e) => { grosorActual = parseInt(e.target.value, 10); });

  $('#btn-deshacer').addEventListener('click', deshacer);
  $('#btn-limpiar').addEventListener('click', () => { limpiarColor(true); });
  $('#btn-descargar').addEventListener('click', () => {
    const out = componerLienzo(canvasPintura, canvasLineas);
    downloadCanvas(out, (dibujoActual ? dibujoActual.id : 'dibujo') + '-coloreado.png');
  });
  $('#btn-imprimir').addEventListener('click', () => {
    const out = componerLienzo(canvasPintura, canvasLineas);
    printCanvas(out, (dibujoActual ? dibujoActual.nombre : 'Dibujo') + ' - Colorea en la Biblio');
  });

  function componerLienzo(capaColor, capaLineas) {
    const out = document.createElement('canvas');
    out.width = capaColor.width; out.height = capaColor.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(capaColor, 0, 0);
    ctx.drawImage(capaLineas, 0, 0);
    return out;
  }

  // ---------- Mi Nombre ----------
  let nombreListo = false;
  let nombreTema = 'estrellas';

  const nombreInput = $('#nombre-input');
  const nombreLetras = $('#nombre-letras');
  const nombreDecor = $('#nombre-decoracion');

  function asegurarNombreListo() {
    if (nombreListo) return;
    nombreListo = true;
    generarNombre();
  }

  function escaparSvg(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generarNombre() {
    const raw = (nombreInput.value || '').trim() || 'Maule';
    const nombre = raw.slice(0, 14);
    const letras = nombre.split('');
    const n = letras.length;
    const anchoMax = 860;
    const tam = clamp(Math.floor(anchoMax / Math.max(n, 1) * 1.15), 60, 170);
    const totalW = n * tam * 0.62;
    const startX = 500 - totalW / 2 + (tam * 0.31);
    const y = 380;

    let letrasSvg = '';
    letras.forEach((ch, i) => {
      const x = startX + i * tam * 0.62;
      const rot = (Math.sin(i * 1.3) * 5).toFixed(1);
      letrasSvg += `<g transform="translate(${x.toFixed(1)},${y}) rotate(${rot})">
        <text text-anchor="middle" dominant-baseline="middle" font-family="Zilla Slab, Georgia, serif" font-weight="700" font-size="${tam}"
          fill="white" stroke="#2f2f2f" stroke-width="${Math.max(3, tam * 0.035).toFixed(1)}" stroke-linejoin="round" paint-order="stroke fill">${escaparSvg(ch)}</text>
      </g>`;
    });
    nombreLetras.innerHTML = letrasSvg;
    nombreDecor.innerHTML = decoracionNombre(nombreTema, nombre);
  }

  function decoracionNombre(tema, nombre) {
    const seed = nombre.length;
    const rand = (i) => { const x = Math.sin(seed * 99 + i * 77) * 10000; return x - Math.floor(x); };
    let out = '';
    const items = {
      estrellas: (x, y, s, r) => `<path transform="translate(${x},${y}) rotate(${r}) scale(${s})" d="M0-18 L5-6 L18-6 L8 2 L12 15 L0 7 L-12 15 L-8 2 L-18-6 L-5-6 Z" fill="white" stroke="#2f2f2f" stroke-width="2.5"/>`,
      flores: (x, y, s, r) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><circle cx="0" cy="-12" r="8" fill="white" stroke="#2f2f2f" stroke-width="2"/><circle cx="11" cy="-4" r="8" fill="white" stroke="#2f2f2f" stroke-width="2"/><circle cx="7" cy="9" r="8" fill="white" stroke="#2f2f2f" stroke-width="2"/><circle cx="-7" cy="9" r="8" fill="white" stroke="#2f2f2f" stroke-width="2"/><circle cx="-11" cy="-4" r="8" fill="white" stroke="#2f2f2f" stroke-width="2"/><circle cx="0" cy="0" r="6" fill="white" stroke="#2f2f2f" stroke-width="2"/></g>`,
      bichos: (x, y, s, r) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><ellipse cx="0" cy="0" rx="14" ry="11" fill="white" stroke="#2f2f2f" stroke-width="2"/><line x1="0" y1="-11" x2="0" y2="11" stroke="#2f2f2f" stroke-width="2"/><circle cx="-5" cy="-2" r="3" fill="white" stroke="#2f2f2f" stroke-width="1.5"/><circle cx="5" cy="-2" r="3" fill="white" stroke="#2f2f2f" stroke-width="1.5"/><circle cx="-4" cy="5" r="2.5" fill="white" stroke="#2f2f2f" stroke-width="1.5"/><circle cx="5" cy="5" r="2.5" fill="white" stroke="#2f2f2f" stroke-width="1.5"/><line x1="-6" y1="-11" x2="-12" y2="-20" stroke="#2f2f2f" stroke-width="1.8"/><line x1="6" y1="-11" x2="12" y2="-20" stroke="#2f2f2f" stroke-width="1.8"/><circle cx="-12" cy="-20" r="2" fill="#2f2f2f"/></g>`,
      espacio: (x, y, s, r) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0-18 L12 10 L-14 -4 L14 -4 L-12 10 Z" fill="white" stroke="#2f2f2f" stroke-width="2.2"/></g>`,
      mar: (x, y, s, r) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-18 0 Q-9 -10 0 0 Q9 10 18 0" fill="none" stroke="#2f2f2f" stroke-width="2.5"/><path d="M-18 10 Q-9 0 0 10 Q9 20 18 10" fill="none" stroke="#2f2f2f" stroke-width="2.5"/></g>`
    };
    const fn = items[tema] || items.estrellas;
    const enZonaLetras = (y) => y > 260 && y < 500;
    for (let i = 0; i < 18; i++) {
      const px = 60 + rand(i * 3) * 880;
      const py = 60 + rand(i * 3 + 1) * 580;
      if (enZonaLetras(py)) continue;
      out += fn(px.toFixed(1), py.toFixed(1), (0.7 + rand(i * 5) * 0.9).toFixed(2), (rand(i * 7) * 360).toFixed(1));
    }
    out += `<rect x="30" y="30" width="940" height="640" rx="24" fill="none" stroke="#c9b89f" stroke-width="4" stroke-dasharray="14 10"/>`;
    out += `<rect x="50" y="50" width="900" height="600" rx="16" fill="none" stroke="#d8cabb" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) {
      const x = 80 + rand(i + 40) * 840;
      const y = 90 + rand(i + 50) * 520;
      if (enZonaLetras(y)) continue;
      out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + rand(i + 60) * 5).toFixed(1)}" fill="white" stroke="#2f2f2f" stroke-width="1.8"/>`;
    }
    return out;
  }

  $$('.opcion-tema').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.opcion-tema').forEach(b => {
        b.classList.toggle('activo', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      nombreTema = btn.dataset.tema;
      generarNombre();
    });
  });
  $('#btn-nombre-crear').addEventListener('click', generarNombre);
  nombreInput.addEventListener('input', generarNombre);
  nombreInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); generarNombre(); } });

  function nombreSvgString() {
    const svg = $('#svg-nombre');
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
  }

  // La tipografía web debe ir dentro del SVG para que no cambie al imprimir o guardar
  let fuenteCss = null;
  async function cargarFuente() {
    if (fuenteCss !== null) return fuenteCss;
    try {
      let css = await (await fetch('https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@700&display=swap')).text();
      const urls = [...new Set(Array.from(css.matchAll(/url\((https:[^)]+)\)/g), m => m[1]))];
      for (const url of urls) {
        const blob = await (await fetch(url)).blob();
        const data = await new Promise((ok, mal) => {
          const fr = new FileReader();
          fr.onload = () => ok(fr.result);
          fr.onerror = mal;
          fr.readAsDataURL(blob);
        });
        css = css.split(url).join(data);
      }
      fuenteCss = css;
    } catch (e) {
      return ''; // sin conexión: se usa Georgia y se reintenta la próxima vez
    }
    return fuenteCss;
  }

  async function nombreSvgConFuente() {
    const css = await cargarFuente();
    return nombreSvgString().replace(/<svg\b[^>]*>/, m => m + '<style>' + css + '</style>');
  }

  $('#btn-nombre-descargar').addEventListener('click', async () => {
    const dataUrl = await svgToPngDataUrl(await nombreSvgConFuente(), 1600);
    downloadDataUrl(dataUrl, 'mi-nombre-para-colorear.png');
  });
  $('#btn-nombre-imprimir').addEventListener('click', async () => {
    const ventana = window.open('', '_blank');
    const dataUrl = await svgToPngDataUrl(await nombreSvgConFuente(), 1600);
    printImage(dataUrl, 'Mi nombre para colorear - Colorea en la Biblio', ventana);
  });
  $('#btn-nombre-colorear').addEventListener('click', async () => {
    const nombre = (nombreInput.value || 'Mi nombre').trim().slice(0, 14) || 'Mi nombre';
    const svg = await nombreSvgConFuente();
    const fakeDibujo = {
      id: 'nombre-' + nombre.toLowerCase().replace(/[^a-z0-9áéíóúñü]/gi, ''),
      nombre: 'Nombre: ' + nombre,
      svg: svg,
      categoria: 'nombre',
      emoji: '✨'
    };
    await cargarDibujoEnLienzo(fakeDibujo);
    irATab('colorear');
  });

  // ---------- Foto a dibujo ----------
  const fotoInput = $('#foto-input');
  const fotoOriginal = $('#foto-original');
  const fotoCanvas = $('#foto-canvas');
  const fotoCtx = fotoCanvas.getContext('2d', { willReadFrequently: true });
  let fotoImagen = null;

  function cargarFoto(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      fotoOriginal.src = e.target.result;
      fotoOriginal.classList.add('visible');
      $('#foto-placeholder-original').classList.add('oculto');
      const img = new Image();
      img.onload = () => { fotoImagen = img; convertirFoto(); };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  fotoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) cargarFoto(e.target.files[0]);
  });

  const subidaZona = $('#subida-zona');
  ['dragenter', 'dragover'].forEach(ev => subidaZona.addEventListener(ev, (e) => {
    e.preventDefault(); subidaZona.classList.add('arrastrando');
  }));
  ['dragleave', 'drop'].forEach(ev => subidaZona.addEventListener(ev, (e) => {
    e.preventDefault(); subidaZona.classList.remove('arrastrando');
  }));
  subidaZona.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) cargarFoto(file);
  });

  function convertirFoto() {
    if (!fotoImagen) return;
    const w = 900, h = 900;
    fotoCanvas.width = w; fotoCanvas.height = h;

    const iw = fotoImagen.naturalWidth, ih = fotoImagen.naturalHeight;
    const scale = Math.min(w / iw, h / ih); // foto completa, sin recortar
    const sw = iw * scale, sh = ih * scale;
    const dx = (w - sw) / 2, dy = (h - sh) / 2;
    fotoCtx.fillStyle = '#fff';
    fotoCtx.fillRect(0, 0, w, h);
    fotoCtx.drawImage(fotoImagen, dx, dy, sw, sh);

    const imgData = fotoCtx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const gray = new Float32Array(w * h);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      gray[p] = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    }

    const dst = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        let sum = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) sum += gray[(y + ky) * w + (x + kx)];
        }
        dst[y * w + x] = sum / 9;
      }
    }
    const src = dst;

    const detalle = parseInt($('#foto-detalle').value, 10); // 1..5
    const grosor = parseInt($('#foto-grosor').value, 10); // 1..4
    const threshold = 70 - (detalle * 8);
    const edge = new Uint8ClampedArray(w * h);

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const gx =
          -1 * src[i - w - 1] + 1 * src[i - w + 1] +
          -2 * src[i - 1]     + 2 * src[i + 1] +
          -1 * src[i + w - 1] + 1 * src[i + w + 1];
        const gy =
          -1 * src[i - w - 1] - 2 * src[i - w] - 1 * src[i - w + 1] +
           1 * src[i + w - 1] + 2 * src[i + w] + 1 * src[i + w + 1];
        edge[i] = Math.sqrt(gx * gx + gy * gy) > threshold ? 1 : 0;
      }
    }

    let finalEdge = edge;
    for (let p = 1; p < grosor; p++) {
      const thickened = new Uint8ClampedArray(w * h);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (finalEdge[i] || finalEdge[i - 1] || finalEdge[i + 1] || finalEdge[i - w] || finalEdge[i + w]) {
            thickened[i] = 1;
          }
        }
      }
      finalEdge = thickened;
    }

    const out = fotoCtx.createImageData(w, h);
    const od = out.data;
    for (let i = 0, p = 0; i < od.length; i += 4, p++) {
      const v = finalEdge[p] ? 30 : 255;
      od[i] = v; od[i + 1] = v; od[i + 2] = v; od[i + 3] = 255;
    }
    fotoCtx.putImageData(out, 0, 0);
    $('#foto-placeholder-resultado').classList.add('oculto');
  }

  $('#btn-foto-convertir').addEventListener('click', () => {
    if (!fotoImagen) { alert('Primero elige una foto.'); return; }
    convertirFoto();
  });
  $('#foto-detalle').addEventListener('input', () => { if (fotoImagen) convertirFoto(); });
  $('#foto-grosor').addEventListener('input', () => { if (fotoImagen) convertirFoto(); });
  $('#btn-foto-descargar').addEventListener('click', () => {
    if (!fotoImagen) { alert('Primero elige una foto y conviértela.'); return; }
    downloadCanvas(fotoCanvas, 'mi-foto-para-colorear.png');
  });
  $('#btn-foto-imprimir').addEventListener('click', () => {
    if (!fotoImagen) { alert('Primero elige una foto y conviértela.'); return; }
    printCanvas(fotoCanvas, 'Mi foto para colorear - Colorea en la Biblio');
  });
  $('#btn-foto-colorear').addEventListener('click', async () => {
    if (!fotoImagen) { alert('Primero elige una foto y conviértela.'); return; }
    const dataUrl = fotoCanvas.toDataURL('image/png');
    const fakeDibujo = { id: 'mi-foto', nombre: 'Mi foto', svg: null, dataUrl: dataUrl, categoria: 'foto', emoji: '📷' };
    await cargarDibujoDesdeDataUrl(fakeDibujo);
    irATab('colorear');
  });

  async function cargarDibujoDesdeDataUrl(dibujo) {
    dibujoActual = dibujo;
    $('#colorear-nombre-dibujo').textContent = 'Estás pintando: ' + dibujo.nombre + '. Toca una parte para rellenarla de color.';
    const img = await loadImage(dibujo.dataUrl);
    ctxLineas.clearRect(0, 0, canvasLineas.width, canvasLineas.height);
    dibujarImagenCentrada(ctxLineas, img, canvasLineas.width, canvasLineas.height);
    hacerLineasTransparentes();
    ctxPintura.fillStyle = '#ffffff';
    ctxPintura.fillRect(0, 0, canvasPintura.width, canvasPintura.height);
    undoStack = [];
    pushUndo();
  }

  // ---------- Dibujo libre ----------
  const canvasLibre = $('#canvas-libre');
  const ctxLibre = canvasLibre.getContext('2d');
  let libreListo = false;
  let librePintando = false;
  let libreUltimo = null;
  let libreHerramienta = 'pincel';
  let libreColor = paletaColores[0]; // igual al color marcado en la paleta
  let libreGrosor = 8;
  let libreUndo = [];
  let libreRehacer = [];
  let formaInicio = null;
  let formaBase = null;

  function asegurarLibreListo() {
    if (libreListo) return;
    libreListo = true;
    limpiarLibre(false);
    pushUndoLibre();
  }

  function limpiarLibre(guardar = true) {
    ctxLibre.fillStyle = '#ffffff';
    ctxLibre.fillRect(0, 0, canvasLibre.width, canvasLibre.height);
    if (guardar) pushUndoLibre();
  }

  function pushUndoLibre() {
    libreRehacer = [];
    try {
      if (libreUndo.length >= 20) libreUndo.shift();
      libreUndo.push(ctxLibre.getImageData(0, 0, canvasLibre.width, canvasLibre.height));
    } catch (e) {}
  }
  function deshacerLibre() {
    if (libreUndo.length <= 1) return;
    libreRehacer.push(libreUndo.pop());
    ctxLibre.putImageData(libreUndo[libreUndo.length - 1], 0, 0);
  }

  function rehacerLibre() {
    const paso = libreRehacer.pop();
    if (!paso) return;
    libreUndo.push(paso);
    ctxLibre.putImageData(paso, 0, 0);
  }

  // Formas y sellos: se dibujan de nuevo mientras se arrastra
  function dibujarForma(a, b) {
    ctxLibre.putImageData(formaBase, 0, 0);
    const c = ctxLibre;
    const radio = Math.max(40, Math.hypot(b.x - a.x, b.y - a.y));
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = libreGrosor;
    c.strokeStyle = libreColor;
    c.beginPath();
    if (libreHerramienta === 'linea') {
      c.moveTo(a.x, a.y); c.lineTo(b.x, b.y);
    } else if (libreHerramienta === 'circulo') {
      c.arc(a.x, a.y, radio, 0, Math.PI * 2);
    } else if (libreHerramienta === 'cuadrado') {
      c.rect(a.x - radio, a.y - radio, radio * 2, radio * 2);
    } else if (libreHerramienta === 'estrella') {
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + i * Math.PI / 5;
        const d = i % 2 ? radio * 0.45 : radio;
        c.lineTo(a.x + Math.cos(ang) * d, a.y + Math.sin(ang) * d);
      }
      c.closePath();
    } else if (libreHerramienta === 'corazon') {
      const { x, y } = a, t = radio;
      c.moveTo(x, y + t);
      c.bezierCurveTo(x - t * 1.6, y, x - t * 0.8, y - t * 1.2, x, y - t * 0.4);
      c.bezierCurveTo(x + t * 0.8, y - t * 1.2, x + t * 1.6, y, x, y + t);
    } else {
      for (let i = 0; i < 6; i++) {
        const ang = i * Math.PI / 3;
        const px = a.x + Math.cos(ang) * radio * 0.65, py = a.y + Math.sin(ang) * radio * 0.65;
        c.moveTo(px + radio * 0.35, py);
        c.arc(px, py, radio * 0.35, 0, Math.PI * 2);
      }
      c.moveTo(a.x + radio * 0.3, a.y);
      c.arc(a.x, a.y, radio * 0.3, 0, Math.PI * 2);
    }
    c.stroke();
    c.restore();
  }

  function getPosLibre(e) {
    const rect = canvasLibre.getBoundingClientRect();
    const scaleX = canvasLibre.width / rect.width;
    const scaleY = canvasLibre.height / rect.height;
    const point = e.touches ? e.touches[0] : e;
    return { x: (point.clientX - rect.left) * scaleX, y: (point.clientY - rect.top) * scaleY };
  }

  function trazoLibre(pos, prev) {
    ctxLibre.save();
    ctxLibre.lineCap = 'round';
    ctxLibre.lineJoin = 'round';
    ctxLibre.lineWidth = libreGrosor;
    ctxLibre.globalCompositeOperation = 'source-over';
    ctxLibre.strokeStyle = libreHerramienta === 'goma' ? '#ffffff' : libreColor;
    ctxLibre.beginPath();
    if (prev) { ctxLibre.moveTo(prev.x, prev.y); ctxLibre.lineTo(pos.x, pos.y); }
    else { ctxLibre.moveTo(pos.x, pos.y); ctxLibre.lineTo(pos.x + 0.1, pos.y + 0.1); }
    ctxLibre.stroke();
    ctxLibre.restore();
  }

  canvasLibre.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    librePintando = true;
    libreUltimo = getPosLibre(e);
    if (libreHerramienta === 'pincel' || libreHerramienta === 'goma') {
      trazoLibre(libreUltimo, null);
    } else {
      formaInicio = libreUltimo;
      formaBase = ctxLibre.getImageData(0, 0, canvasLibre.width, canvasLibre.height);
      dibujarForma(formaInicio, libreUltimo);
    }
    try { canvasLibre.setPointerCapture && canvasLibre.setPointerCapture(e.pointerId); } catch (err) {}
  });
  canvasLibre.addEventListener('pointermove', (e) => {
    if (!librePintando) return;
    const pos = getPosLibre(e);
    if (formaInicio) dibujarForma(formaInicio, pos);
    else trazoLibre(pos, libreUltimo);
    libreUltimo = pos;
  });
  function finLibre() { if (!librePintando) return; librePintando = false; formaInicio = null; libreUltimo = null; pushUndoLibre(); }
  canvasLibre.addEventListener('pointerup', finLibre);
  canvasLibre.addEventListener('pointerleave', finLibre);
  canvasLibre.addEventListener('pointercancel', finLibre);
  canvasLibre.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  canvasLibre.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  $$('.btn-herramienta[data-tool-libre]').forEach(btn => {
    btn.addEventListener('click', () => {
      libreHerramienta = btn.dataset.toolLibre;
      $$('.btn-herramienta[data-tool-libre]').forEach(b => {
        b.classList.toggle('activo', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  });
  construirPaleta('#paleta-libre', '#color-picker-libre', '#color-propio-muestra-libre', (c) => { libreColor = c; });
  $('#color-propio-muestra-libre').style.background = libreColor;
  $('#grosor-libre').addEventListener('input', (e) => { libreGrosor = parseInt(e.target.value, 10); });
  $('#btn-deshacer-libre').addEventListener('click', deshacerLibre);
  $('#btn-rehacer-libre').addEventListener('click', rehacerLibre);
  $('#btn-limpiar-libre').addEventListener('click', () => limpiarLibre(true));
  $('#btn-descargar-libre').addEventListener('click', () => downloadCanvas(canvasLibre, 'mi-dibujo-libre.png'));
  $('#btn-imprimir-libre').addEventListener('click', () => printCanvas(canvasLibre, 'Mi dibujo libre - Colorea en la Biblio'));

  // ---------- Banco de dibujos (archivos subidos a la carpeta dibujos/) ----------
  function archivoAId(archivo, i) {
    const base = archivo.split('/').pop().replace(/\.[^.]+$/, '');
    const slug = base.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return 'banco-' + (slug || 'dibujo') + '-' + i;
  }

  async function cargarBanco() {
    const catalogo = (typeof CATALOGO_DIBUJOS !== 'undefined' && Array.isArray(CATALOGO_DIBUJOS))
      ? CATALOGO_DIBUJOS : [];
    await Promise.all(catalogo.map(async (item, i) => {
      if (!item || !item.archivo) return;
      const esSvg = /\.svg(\?.*)?$/i.test(item.archivo);
      let svg = null;
      let dataUrl = null;
      try {
        if (esSvg) {
          try {
            const resp = await fetch(item.archivo);
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            svg = await resp.text();
            if (!svg.includes('<svg')) { console.warn('Archivo vacío o no válido:', item.archivo); return; }
            dataUrl = svgToDataUrl(svg);
          } catch (e) {
            const img = await loadImage(item.archivo);
            const c = document.createElement('canvas');
            c.width = 800; c.height = 800;
            dibujarImagenCentrada(c.getContext('2d'), img, 800, 800);
            dataUrl = c.toDataURL('image/png');
          }
        } else {
          const img = await loadImage(item.archivo);
          const c = document.createElement('canvas');
          c.width = 800; c.height = 800;
          dibujarImagenCentrada(c.getContext('2d'), img, 800, 800);
          dataUrl = c.toDataURL('image/png');
        }
        const id = item.id || archivoAId(item.archivo, i);
        if (DIBUJOS.some(d => d.id === id)) return;
        DIBUJOS.push({
          id: id,
          nombre: item.nombre || item.archivo.split('/').pop().replace(/\.[^.]+$/, ''),
          categoria: item.categoria || 'todos',
          emoji: item.emoji || '🖍️',
          svg: svg,
          dataUrl: dataUrl
        });
      } catch (err) {
        console.warn('No se pudo cargar el dibujo del banco:', item.archivo, err);
      }
    }));
    // mismo orden que en catalogo.js
    const orden = catalogo.map((item, i) => item.id || archivoAId(item.archivo, i));
    DIBUJOS.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));
    renderGaleria();
  }

  // ---------- Compatibilidad con navegadores sin Pointer Events ----------
  if (!window.PointerEvent) {
    const punto = (e) => (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    canvasPintura.addEventListener('mousedown', (e) => pointerDown(e));
    canvasPintura.addEventListener('mousemove', (e) => pointerMove(e));
    window.addEventListener('mouseup', pointerUp);
    canvasPintura.addEventListener('touchstart', (e) => {
      const p = punto(e);
      pointerDown({ clientX: p.clientX, clientY: p.clientY, button: 0 });
    }, { passive: false });
    canvasPintura.addEventListener('touchmove', (e) => {
      const p = punto(e);
      pointerMove({ clientX: p.clientX, clientY: p.clientY });
    }, { passive: false });
    window.addEventListener('touchend', pointerUp);
    canvasLibre.addEventListener('mousedown', (e) => {
      librePintando = true; libreUltimo = getPosLibre(e); trazoLibre(libreUltimo, null);
    });
    canvasLibre.addEventListener('mousemove', (e) => {
      if (!librePintando) return;
      const pos = getPosLibre(e); trazoLibre(pos, libreUltimo); libreUltimo = pos;
    });
    window.addEventListener('mouseup', finLibre);
    canvasLibre.addEventListener('touchstart', (e) => {
      const p = punto(e);
      librePintando = true; libreUltimo = getPosLibre({ clientX: p.clientX, clientY: p.clientY });
      trazoLibre(libreUltimo, null);
    }, { passive: false });
    canvasLibre.addEventListener('touchmove', (e) => {
      if (!librePintando) return;
      const p = punto(e);
      const pos = getPosLibre({ clientX: p.clientX, clientY: p.clientY });
      trazoLibre(pos, libreUltimo); libreUltimo = pos;
    }, { passive: false });
    window.addEventListener('touchend', finLibre);
  }

  // ---------- Init ----------
  renderGaleria();
  cargarBanco();
  const hash = (location.hash || '').replace('#', '').toLowerCase();
  if (['galeria', 'colorear', 'nombre', 'foto', 'libre'].includes(hash)) {
    irATab(hash);
  }

})();
