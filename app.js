const API = 'https://dummyjson.com';
const productRows = document.querySelector('#products');
const loadButton = document.querySelector('#load-products');
const statusBox = document.querySelector('#status');
const countBox = document.querySelector('#result-count');
const healthBox = document.querySelector('#api-health');
const requestStatus = document.querySelector('#request-status');
const httpCode = document.querySelector('#http-code');
const resultFields = document.querySelector('#result-fields');
const responseBox = document.querySelector('#response');

const endpointConfig = {
  collection: { method: 'GET', path: '/products?limit=5', label: 'Colección de productos' },
  single: { method: 'GET', path: '/products/1', label: 'Producto con ID 1' },
  search: { method: 'GET', path: '/products/search?q=phone', label: 'Búsqueda de productos' },
  missing: { method: 'GET', path: '/products/999999', label: 'Identificador inexistente' },
};

function setCatalogStatus(message, kind = 'neutral') {
  statusBox.textContent = message;
  statusBox.className = `status status-${kind}`;
}

function makeCell(text, className = '') {
  const cell = document.createElement('td');
  cell.textContent = text;
  if (className) cell.className = className;
  return cell;
}

function renderProductRow(product) {
  const row = document.createElement('tr');
  row.append(makeCell(`#${product.id}`, 'product-id'));

  const productCell = document.createElement('td');
  productCell.className = 'product-name';
  const thumb = document.createElement('span');
  thumb.className = 'product-thumb';
  thumb.setAttribute('aria-hidden', 'true');
  if (typeof product.thumbnail === 'string' && product.thumbnail.startsWith('https://')) {
    const image = document.createElement('img');
    image.src = product.thumbnail;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => { thumb.textContent = '▤'; }, { once: true });
    thumb.append(image);
  } else {
    thumb.textContent = '▤';
  }
  const name = document.createElement('span');
  name.textContent = product.title || 'Producto sin nombre';
  productCell.append(thumb, name);
  row.append(productCell);

  const category = document.createElement('td');
  const categoryTag = document.createElement('span');
  categoryTag.className = 'category-tag';
  categoryTag.textContent = product.category || 'Sin categoría';
  category.append(categoryTag);
  row.append(category);

  const price = Number(product.price);
  row.append(makeCell(Number.isFinite(price)
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
    : 'No disponible', 'price-cell'));
  row.append(makeCell(Number.isFinite(Number(product.rating)) ? `★ ${Number(product.rating).toFixed(1)}` : '—', 'rating'));
  row.append(makeCell(Number.isFinite(Number(product.stock)) ? String(product.stock) : '—', 'stock'));
  return row;
}

function renderProducts(products) {
  productRows.replaceChildren();
  products.forEach((product) => productRows.append(renderProductRow(product)));
}

async function sendRequest(path, options = {}) {
  const response = await fetch(`${API}${path}`, options);
  const text = await response.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { rawResponse: text };
  }
  return { response, body };
}

function addField(label, value) {
  const chip = document.createElement('span');
  chip.className = 'field-chip';
  const key = document.createElement('b');
  key.textContent = `${label}: `;
  chip.append(key, document.createTextNode(String(value)));
  resultFields.append(chip);
}

function showSummary(body) {
  resultFields.replaceChildren();
  if (Array.isArray(body.products)) {
    addField('products', `arreglo de ${body.products.length}`);
    if ('total' in body) addField('total', body.total);
    if ('skip' in body) addField('skip', body.skip);
    if ('limit' in body) addField('limit', body.limit);
  } else if (body && typeof body === 'object') {
    const interesting = ['id', 'title', 'category', 'price', 'rating', 'stock', 'isDeleted', 'deletedOn', 'message'];
    const found = interesting.filter((key) => key in body);
    if (found.length) found.slice(0, 7).forEach((key) => addField(key, body[key]));
    else Object.keys(body).slice(0, 6).forEach((key) => addField(key, JSON.stringify(body[key])));
    if (!found.length && !Object.keys(body).length) resultFields.textContent = 'La API devolvió un objeto JSON vacío.';
  } else {
    resultFields.textContent = 'La respuesta no contiene un objeto JSON.';
  }
}

function displayResponse({ method, path, response, body, label }) {
  const statusText = response.statusText || (response.status === 404 ? 'Not Found' : 'Respuesta recibida');
  requestStatus.textContent = `${label} · ${method} ${API}${path} · ${statusText}`;
  httpCode.textContent = `HTTP ${response.status}`;
  httpCode.className = `http-code ${response.ok ? 'is-success' : 'is-error'}`;
  responseBox.textContent = JSON.stringify(body, null, 2);
  showSummary(body);
}

async function runEndpoint(config) {
  requestStatus.textContent = `Enviando ${config.method} ${API}${config.path}…`;
  httpCode.textContent = '…';
  httpCode.className = 'http-code';
  resultFields.textContent = 'Esperando respuesta del servicio…';
  responseBox.textContent = 'Esperando respuesta…';
  try {
    const result = await sendRequest(config.path, { method: config.method });
    displayResponse({ ...config, ...result });
  } catch (error) {
    requestStatus.textContent = `Error de red · ${error.message}`;
    httpCode.textContent = 'Sin HTTP';
    httpCode.className = 'http-code is-error';
    resultFields.textContent = 'No llegó una respuesta HTTP. Comprueba la conexión e inténtalo de nuevo.';
    responseBox.textContent = 'Error de red: no se pudo leer la respuesta del servicio.';
  }
}

loadButton.addEventListener('click', async () => {
  loadButton.disabled = true;
  countBox.textContent = 'Cargando…';
  healthBox.textContent = 'Conectando…';
  setCatalogStatus('Consultando el catálogo de DummyJSON…', 'loading');
  try {
    const { response, body } = await sendRequest('/products?limit=5');
    if (!response.ok) throw new Error(`La API respondió HTTP ${response.status}.`);
    if (!Array.isArray(body.products) || body.products.length < 5) {
      throw new Error('La respuesta no contiene cinco productos para mostrar.');
    }
    renderProducts(body.products.slice(0, 5));
    countBox.textContent = String(Math.min(body.products.length, 5));
    healthBox.textContent = `HTTP ${response.status} · Activa`;
    setCatalogStatus(`Respuesta correcta: se recibieron ${Math.min(body.products.length, 5)} productos mediante GET. La colección completa contiene ${body.total ?? '—'} elementos.`, 'success');
  } catch (error) {
    productRows.replaceChildren();
    const row = document.createElement('tr');
    row.className = 'empty-row';
    const cell = document.createElement('td');
    cell.colSpan = 6;
    const title = document.createElement('strong');
    title.textContent = 'No se pudo cargar el catálogo';
    const detail = document.createElement('small');
    detail.textContent = `${error.message} Revisa tu conexión e inténtalo de nuevo.`;
    cell.append(title, detail);
    row.append(cell);
    productRows.append(row);
    countBox.textContent = '—';
    healthBox.textContent = 'Sin conexión';
    setCatalogStatus(`No fue posible consultar los productos. ${error.message} Comprueba Internet e inténtalo otra vez.`, 'error');
  } finally {
    loadButton.disabled = false;
  }
});

document.querySelectorAll('[data-endpoint]').forEach((button) => {
  button.addEventListener('click', () => runEndpoint(endpointConfig[button.dataset.endpoint]));
});

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', async () => {
    document.querySelectorAll('[data-action]').forEach((item) => { item.disabled = true; });
    const action = button.dataset.action;
    const config = action === 'post'
      ? { method: 'POST', path: '/products/add', label: 'Crear producto ficticio' }
      : action === 'delete'
        ? { method: 'DELETE', path: '/products/1', label: 'Solicitud de eliminación' }
        : { method: 'GET', path: '/products/1', label: 'Comprobación del producto 1' };
    try {
      const options = config.method === 'POST'
        ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Producto de práctica REST', price: 24.5, category: 'demo' }) }
        : { method: config.method };
      const result = await sendRequest(config.path, options);
      displayResponse({ ...config, ...result });
    } catch (error) {
      requestStatus.textContent = `Error de red · ${error.message}`;
      httpCode.textContent = 'Sin HTTP';
      httpCode.className = 'http-code is-error';
      resultFields.textContent = 'No llegó una respuesta HTTP. Comprueba la conexión.';
      responseBox.textContent = 'Error de red: no se pudo leer la respuesta del servicio.';
    } finally {
      document.querySelectorAll('[data-action]').forEach((item) => { item.disabled = false; });
    }
  });
});
