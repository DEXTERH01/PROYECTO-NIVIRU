// Base de datos de productos
const allProducts = [
  /*monitores*/
  { id: 1, name: "Monitor ASUS TUF Gaming VG27AQ 27\" 2K 165Hz", price: 1299, category: "Monitores", brand: "ASUS", image: "https://m.media-amazon.com/images/I/71cwXnpimwL.jpg" },
  { id: 2, name: "Monitor HP OMEN 27\" 144Hz QHD Gaming", price: 1450, category: "Monitores", brand: "HP", image: "https://hp.widen.net/content/vcrhurl3vb/png/vcrhurl3vb.png?w=800&h=600&dpi=72&color=ffffff00" },
  { id: 3, name: "Monitor ACER Nitro XV272U 27\" IPS 170Hz", price: 1199, category: "Monitores", brand: "ACER", image: "https://m.media-amazon.com/images/I/61989XHTiVL._AC_SL1200_.jpg" },
  { id: 4, name: "Monitor MSI Optix MAG274QRF-QD 27\" 165Hz", price: 1599, category: "Monitores", brand: "MSI", image: "https://asset.msi.com/resize/image/global/product/product_16421394998e3c22d5813d74e8ff6a05b8ef5e5c22.png62405b38c58fe0f07fcef2367d8a9ba1/600.png" },
  { id: 5, name: "Monitor ASUS ROG Swift PG279QM 27\" 240Hz", price: 2199, category: "Monitores", brand: "ASUS", image: "https://computerspace.in/cdn/shop/products/48645_a87493a8-04cf-4398-b865-59c79661681c.jpg?v=1629049224" },
  { id: 6, name: "Monitor Samsung Odyssey G7 32\" Curved 240Hz", price: 2499, category: "Monitores", brand: "SAMSUNG", image: "https://images.samsung.com/is/image/samsung/p6pim/es/lc32g73tqsrxen/gallery/es-lc27g73tqsux-330514-lc32g73tqsrxen-thumb-457255880" },
  { id: 7, name: "Monitor Samsung Odyssey OLED G8 S32DG800SU 32 UltraHD 4K 240Hz OLED", price: 3000, category: "Monitores", brand: "SAMSUNG", image: "https://images.samsung.com/is/image/samsung/p6pim/ar/ls32dg800slxzb/gallery/ar-odyssey-oled-g8-g80sd-ls32dg800slxzb-542186332?$Q90_1248_936_F_PNG$" },
  { id: 8, name: "Monitor HP Series 7 Pro 727pu 27 IPS QHD 60Hz Thunderbolt 4 ", price: 2100, category: "Monitores", brand: "HP", image: "https://thumb.pccomponentes.com/w-530-530/articles/1088/10889579/1737-monitor-hp-series-7-pro-727pu-27-ips-qhd-60hz-thunderbolt-4-hdr400-freesync-vesa-ethernet.jpg" },
  { id: 9, name: "Monitor MSI MAG 275CQF E18 27 WQHD 180Hz ", price: 600, category: "Monitores", brand: "MSI", image: "https://thumb.pccomponentes.com/w-530-530/articles/1093/10936607/1245-monitor-msi-mag-275cqf-e18-27-wqhd-180hz-curvo-rapid-va-hdr-adaptive-sync-sin-marco.jpg" },
  { id: 10, name: "Monitor Acer Nitro KG241YX3BIP 23.8 FHD 200Hz ", price: 499, category: "Monitores", brand: "ACER", image: "https://thumb.pccomponentes.com/w-530-530/articles/1094/10945100/1101-monitor-acer-nitro-kg241yx3bip-238-fhd-200hz-va-freesync-premium-hdr10-foto.jpg" },

  /*procesadores*/
  { id: 11, name: "Procesador AMD Ryzen 5 5600X 6-Core 3.7GHz", price: 899, category: "Procesadores", brand: "AMD", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1rxFjcaBOFzGPxtRqxtWnxgP9Cm-igSyQXg&s" },
  { id: 12, name: "Procesador AMD Ryzen 7 5800X 8-Core 3.8GHz", price: 1399, category: "Procesadores", brand: "AMD", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUScM9H816_iA04UKwdX8qphoMaKxscg8x6g&s" },
  { id: 13, name: "Procesador Intel Core i5-12400F 2.5 GHz", price: 750, category: "Procesadores", brand: "INTEL", image: "https://thumb.pccomponentes.com/w-530-530/articles/83/834922/147-intel-core-i5-12400f-25-ghz-foto.jpg" },
  { id: 14, name: "Procesador Intel Core i7-14700KF 3.4/5.6GHz Box", price: 1500, category: "Procesadores", brand: "INTEL", image: "https://thumb.pccomponentes.com/w-530-530/articles/1077/10779168/1558-intel-core-i7-14700kf-34-56ghz-box-comprar.jpg" },
  { id: 15, name: "Procesador Intel Core Ultra 5 245K IA Integrada 4.2/5.2GHz Box", price: 699, category: "Procesadores", brand: "INTEL", image: "https://thumb.pccomponentes.com/w-530-530/articles/1086/10860623/1654-intel-core-ultra-5-245k-ia-integrada-42-52ghz-box-comprar.jpg" },
  { id: 16, name: "Procesador Intel Core i9-14900KF 3.2/6GHz Box", price: 2339, category: "Procesadores", brand: "INTEL", image: "https://thumb.pccomponentes.com/w-530-530/articles/1077/10779174/1127-intel-core-i9-14900kf-32-6ghz-box.jpg" },
  { id: 17, name: "Procesador Intel Core i3-12100 3.3 GHz", price: 449, category: "Procesadores", brand: "INTEL", image: "https://thumb.pccomponentes.com/w-530-530/articles/83/834924/1201-intel-core-i3-12100-43-ghz.jpg" },
  { id: 18, name: "Procesador AMD Ryzen 5 7600X 4.7 GHz Box sin Ventilador", price: 449, category: "Procesadores", brand: "AMD", image: "https://thumb.pccomponentes.com/w-530-530/articles/1057/10570001/1546-amd-ryzen-5-7600x-47-ghz-box-sin-ventilador-comprar.jpg" },
  { id: 19, name: "Procesador AMD Ryzen 9 9900X 4.4/5.6GHz", price: 1599, category: "Procesadores", brand: "AMD", image: "https://thumb.pccomponentes.com/w-530-530/articles/1084/10845780/1783-amd-ryzen-9-9900x-44-56ghz.jpg" },
  { id: 20, name: "Procesador AMD Ryzen 5 5600 3.5GHz Box", price: 299, category: "Procesadores", brand: "AMD", image: "https://thumb.pccomponentes.com/w-530-530/articles/1020/10204429/115-amd-ryzen-5-5600-35ghz-box-mejor-precio.jpg" },

  /*placas madres*/
  { id: 21, name: "Placa Madre ASUS TUF Gaming B550-PLUS", price: 699, category: "Placas Madre", brand: "ASUS", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShS-iN7glfJnrh7P9lVji8o-FT4Ej9B5lPig&s" },
  { id: 22, name: "Placa Madre MSI MAG B550 TOMAHAWK", price: 799, category: "Placas Madre", brand: "MSI", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREBBS6mMLaL8ol2ueoGsYMqzv0uSKIDZYE9w&s" },
  { id: 23, name: "Placa Base ASUS PRIME B860M-K", price: 440, category: "Placas Madre", brand: "ASUS", image: "https://thumb.pccomponentes.com/w-530-530/articles/1086/10865589/1464-asus-prime-b860m-k-comprar.jpg" },
  { id: 24, name: "Placa Base ASUS TUF GAMING B760 PLUS WIFI", price: 800, category: "Placas Madre", brand: "MSI", image: "https://thumb.pccomponentes.com/w-530-530/articles/1064/10641600/1229-msi-mpg-z790-edge-wifi-ddr4.jpg" },
  { id: 25, name: "Placa Base MSI MPG Z790 EDGE WIFI DDR4", price: 2000, category: "Placas Madre", brand: "MSI", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr2iIMHJqvSkWDOS2FjU1mGcLbEA71CI3dPA&s" },
  
  /*laptops*/
  { id: 26, name: "Laptop HP Pavilion Gaming 15\" Ryzen 5", price: 3299, category: "Laptops", brand: "HP", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsnfmC3Xc5z5FLA1PqQ2rLV0LjcknvkDrjHg&s" },
  { id: 27, name: "Laptop ASUS TUF Gaming A15 Ryzen 7", price: 4199, category: "Laptops", brand: "ASUS", image: "https://www.lacuracao.pe/media/catalog/product/f/a/fa506ncr-hn005w_1.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 28, name: "Portátil Acer Predator PH18-72-944J 18 Intel Core i9-14900HX ", price: 10000, category: "Laptops", brand: "ACER", image: "https://thumb.pccomponentes.com/w-530-530/articles/1094/10943472/1742-portatil-acer-predator-ph18-72-944j-18-intel-core-i9-14900hx-32gb-1tb-ssd-rtx-4080-12gb-windows-11-home-teclado-frances.jpg" },
  { id: 29, name: "Laptop Toshiba Dynabook Tecra A50-J15 Core i7-1165G7 ", price: 3100, category: "Laptops", brand: "TOSHIBA", image: "https://media.falabella.com/falabellaPE/148518792_01/w=1500,h=1500,fit=pad" },
  { id: 30, name: "Portátil HP Victus Gaming Laptop 15-fb3030np AMD Ryzen ", price: 3999, category: "Laptops", brand: "HP", image: "https://thumb.pccomponentes.com/w-530-530/articles/1093/10935112/15-hp-victus-gaming-laptop-15-fb3030np-amd-ryzen-ai-5-240-24gb-1tb-ssd-rtx-5050-156-pt.jpg" },
  
  /*perifericos*/
  { id: 31, name: "Teclado Mecánico ASUS ROG Strix Scope", price: 449, category: "Periféricos", brand: "ASUS", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIBgKs9v1QMk_62P7qfYnSo64DfXmn9yybFw&s" },
  { id: 32, name: "Mouse Logitech G502 HERO Gaming", price: 249, category: "Periféricos", brand: "LOGITECH", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYj0zUU-iRFmN-5-L_lQ9L-xKvMjr6mBVetw&s" },
  { id: 33, name: "Audífonos HyperX Cloud II Gaming", price: 399, category: "Periféricos", brand: "HYPERX", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiRD7cR-2iDueDXbsf5do-TydmyMNlWPSAjg&s" },
  { id: 34, name: "Webcam Logitech C920 HD Pro", price: 299, category: "Periféricos", brand: "LOGITECH", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwGVCvRfh2gM5CLEGmVGq_sfofnkKwrNu4VQ&s" },
  { id: 35, name: "Impresora Multifuncional EcoTank L3250 WIFI", price: 700, category: "Periféricos", brand: "EPPSON", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYzRgC_2NQqvoLYR6kc_tVf3A4JqvRTQlI8Q&s" },
  
  /*almacenamiento*/
  { id: 36, name: "SSD Kingston 1TB NVMe M.2", price: 549, category: "Almacenamiento", brand: "KINGSTON", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPOKh6C-NBn_z-0LLDcaTASq6CsICa0ZGoHg&s" },
  { id: 37, name: "Disco Duro WD BLACK SN7100 2TB Disco SSD 7250MB/s ", price: 800, category: "Almacenamiento", brand: "KINGSTON", image: "https://thumb.pccomponentes.com/w-530-530/articles/1086/10869888/1608-wd-black-sn7100-2tb-disco-ssd-7250mb-s-nvme-pcie-40-m2-gen4-tlc-3d-nand.jpg" },
  { id: 38, name: "Disco Duro Samsung 990 EVO Plus 2TB Disco SSD ", price: 549, category: "Almacenamiento", brand: "SAMSUNG", image: "https://thumb.pccomponentes.com/w-530-530/articles/1085/10859848/1575-samsung-990-evo-plus-2tb-disco-ssd-7250mb-s-nvme-pcie-50-x2-nvme-20-nand.jpg" },
  
  /*Memoria Ram*/
  { id: 39, name: "RAM Corsair Vengeance 16GB DDR4 3200MHz", price: 349, category: "Memoria RAM", brand: "CORSAIR", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZH7I1hN5o7qbMueNbwZZrDxD4QvoyjS4PEg&s" },
  { id: 40, name: "Memoria RAM Kingston FURY Beast DDR4 3200 MHz 8GG", price: 150, category: "Memoria RAM", brand: "CORSAIR", image: "https://thumb.pccomponentes.com/w-530-530/articles/43/432662/1958-kingston-fury-beast-ddr4-3200-mhz-8gb-cl16.jpg" },


  /*tarjeta grafica*/
  { id: 41, name: "Tarjeta Gráfica MSI GeForce RTX 5060 Ti VENTUS 2X OC PLUS 16GB GDDR7", price: 2500, category: "Tarjeta Gráfica", brand: "Nvidia", image: "https://thumb.pccomponentes.com/w-530-530/articles/1087/10875112/1144-msi-geforce-rtx-5060-ti-ventus-2x-oc-plus-16gb-gddr7-reflex-2-rtx-ai-dlss4.jpg" },
  { id: 42, name: "Tarjeta Gráfica ASUS Dual GeForce RTX 3050 OC Edition 6GB GDDR6", price: 1000, category: "Tarjeta Gráfica", brand: "Nvidia", image: "https://thumb.pccomponentes.com/w-530-530/articles/1081/10814701/1663-asus-dual-geforce-rtx-3050-oc-edition-6gb-gddr6.jpg" },
  { id: 43, name: "Tarjeta Gráfica Biostar GeForce GTX 1050 4GB GDDR5", price: 600, category: "Tarjeta Gráfica", brand: "Nvidia", image: "https://thumb.pccomponentes.com/w-530-530/articles/1096/10969104/1390-tarjeta-grafica-biostar-geforce-gtx-1050-4gb-gddr5.jpg" },
  { id: 44, name: "Tarjeta Gráfica Zotac Gaming GeForce GTX 1660 Ti Twin Fan 6GB GDDR6", price: 750, category: "Tarjeta Gráfica", brand: "Nvidia", image: "https://thumb.pccomponentes.com/w-530-530/articles/18/186500/1.jpg" },
  { id: 45, name: "Tarjeta Gráfica MSI GeForce RTX 3050 LP E 6G OC 6GB GDDR6", price: 999, category: "Tarjeta Gráfica", brand: "Nvidia", image: "https://thumb.pccomponentes.com/w-530-530/articles/1097/10976098/1932-tarjeta-grafica-msi-geforce-rtx-3050-lp-e-6g-oc-6gb-gddr6.jpg" },
  
];

let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 12;

// --- RENDERIZAR PRODUCTOS ---
function renderProducts() {
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  const grid = document.getElementById('productsGrid');
  if (!grid) return; // Validación por si el script corre en una página sin grid

  grid.innerHTML = '';

  productsToShow.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-name">${product.name}</div>
      <div class="product-price">S/ ${product.price}</div>
      <div class="product-buttons">
        <button class="btn btn-cart" onclick="addToCart(${product.id})">🛒 Agregar</button>
        <button class="btn btn-info" onclick="viewProduct(${product.id})">👁️ Ver</button>
      </div>
    `;
    grid.appendChild(card);
  });

  updateResultsCount();
  renderPagination();
}

// --- CONTADOR ---
function updateResultsCount() {
  const countElement = document.getElementById('resultsCount');
  if (countElement) {
    countElement.textContent = `Mostrando ${filteredProducts.length} productos`;
  }
}

// --- PAGINACIÓN ---
function renderPagination() {
  const pagination = document.getElementById('pagination');
  if (!pagination) return;
  
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  pagination.innerHTML = '';

  // Prev
  const prevBtn = document.createElement('button');
  prevBtn.textContent = '←';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    currentPage--;
    renderProducts();
  };
  pagination.appendChild(prevBtn);

  // Números
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.className = i === currentPage ? 'active' : '';
    btn.onclick = () => {
      currentPage = i;
      renderProducts();
    };
    pagination.appendChild(btn);
  }

  // Next
  const nextBtn = document.createElement('button');
  nextBtn.textContent = '→';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    currentPage++;
    renderProducts();
  };
  pagination.appendChild(nextBtn);
}

// --- FILTROS ---
function applyFilters() {
  const categories = [];
  const brands = [];

  document.querySelectorAll('input[type="checkbox"][id^="cat-"]').forEach(cb => {
    if (cb.checked) categories.push(cb.value);
  });

  document.querySelectorAll('input[type="checkbox"][id^="marca-"]').forEach(cb => {
    if (cb.checked) brands.push(cb.value);
  });

  const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
  const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;

  filteredProducts = allProducts.filter(product => {
    const categoryMatch = categories.length === 0 || categories.includes(product.category);
    const brandMatch = brands.length === 0 || brands.includes(product.brand);
    const priceMatch = product.price >= minPrice && product.price <= maxPrice;

    return categoryMatch && brandMatch && priceMatch;
  });

  currentPage = 1;
  renderProducts();
}

// --- LÓGICA DE CARRITO (FUNCIONALIDAD REAL) ---
function addToCart(id) {
  // 1. Buscar el producto en la base de datos
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  // 2. Obtener carrito actual del LocalStorage (o crear uno vacío)
  let cart = JSON.parse(localStorage.getItem('cartNiviru')) || [];

  // 3. Verificar si el producto ya existe en el carrito
  const existingProduct = cart.find(item => item.id === id);

  if (existingProduct) {
    existingProduct.qty++; // Si existe, aumentamos cantidad
  } else {
    // Si no existe, lo agregamos con cantidad 1
    cart.push({ ...product, qty: 1 });
  }

  // 4. Guardar de nuevo en LocalStorage
  localStorage.setItem('cartNiviru', JSON.stringify(cart));

  // 5. Feedback visual (simple alerta por ahora)
  alert(`✅ ¡${product.name} agregado al carrito!`);
}

function viewProduct(id) {
  // Simulación de ver detalles
  const product = allProducts.find(p => p.id === id);
  alert(`Detalles de: ${product.name}\nPrecio: S/ ${product.price}\nMarca: ${product.brand}`);
}

// Inicializar vista solo si existe el contenedor
if(document.getElementById('productsGrid')) {
  renderProducts();
}