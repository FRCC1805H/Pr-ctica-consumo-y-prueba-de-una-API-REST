const API = 'https://dummyjson.com';
const loadButton = document.querySelector('#load-products');
const productsHost = document.querySelector('#products');
const statusBox = document.querySelector('#status');
const countBox = document.querySelector('#result-count');
const requestStatus = document.querySelector('#request-status');
const responseBox = document.querySelector('#response');

function setStatus(message, kind = '') {
  statusBox.textContent = message;
  statusBox.className = `status ${kind}`.trim();
}

function showProducts(products) {
  productsHost.replaceChildren();
  for (const product of products) {
    const card = document.createElement('article');
    card.className = 'product-card';
    const id = document.createElement('span');
    id.className = 'product-number';
    id.textContent = `PRODUCTO #${product.id}`;
    const title = document.createElement('h3');
    title.textContent = product.title ?? 'Producto sin nombre';
    const category = document.createElement('span');
    category.className = 'category';
    category.textContent = product.category ?? 'Sin categoría';
    const price = document.createElement('strong');
    price.className = 'price';
    price.textContent = `$${Number(product.price).toFixed(2)}`;
    card.append(id, title, category, price);
    productsHost.append(card);
  }
}

async function request(url, options) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

loadButton.addEventListener('click', async () => {
  loadButton.disabled = true;
  productsHost.replaceChildren();
  countBox.textContent = 'Consultando…';
  setStatus('Consultando el catálogo de DummyJSON…', 'loading');
  try {
    const { response, body } = await request(`${API}/products?limit=5`);
    if (!response.ok) throw new Error(`El servidor respondió ${response.status}.`);
    if (!Array.isArray(body.products)) throw new Error('La respuesta no contiene una lista de productos válida.');
    showProducts(body.products);
    countBox.textContent = `${body.products.length} productos`;
    setStatus(`Solicitud GET completada · HTTP ${response.status} · ${body.total} productos disponibles en la API.`, 'success');
  } catch (error) {
    countBox.textContent = 'Error';
    setStatus(`No se pudieron cargar los productos. ${error.message} Revisa tu conexión e inténtalo otra vez.`, 'error');
  } finally {
    loadButton.disabled = false;
  }
});

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', async () => {
    const action = button.dataset.action;
    document.querySelectorAll('[data-action]').forEach((item) => { item.disabled = true; });
    requestStatus.textContent = 'Enviando solicitud…';
    responseBox.textContent = 'Esperando respuesta…';
    try {
      let method;
      let url;
      let options;
      if (action === 'post') {
        method = 'POST'; url = `${API}/products/add`;
        options = { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Producto de práctica', price: 24.5, category: 'demo' }) };
      } else if (action === 'delete') {
        method = 'DELETE'; url = `${API}/products/1`; options = { method };
      } else {
        method = 'GET'; url = `${API}/products/1`; options = {};
      }
      const { response, body } = await request(url, options);
      requestStatus.textContent = `${method} ${url} · HTTP ${response.status} ${response.statusText}`;
      responseBox.textContent = JSON.stringify(body, null, 2);
    } catch (error) {
      requestStatus.textContent = `Error de red: ${error.message}`;
      responseBox.textContent = 'No se recibió una respuesta HTTP. Comprueba tu conexión.';
    } finally {
      document.querySelectorAll('[data-action]').forEach((item) => { item.disabled = false; });
    }
  });
});
