// Products Data - Moroccan Cooperatives Products
const productsData = {
    "products": [{
            "title": "ماء الورد 125مل",
            "imageURL": "https://elhoracare.com/cdn/shop/products/rose-water-morocco.jpg",
            "description": "ماء ورد طبيعي 100% مستخرج من ورد الدمشق في قلعة مڭونة",
            "category": "Rose Products",
            "price": "25–45 درهم",
            "cooperative": "Rose Valley Collective",
            "roi": "18-22%"
        },
        {
            "title": "زيت الورد الأساسي 10مل",
            "imageURL": "https://www.amazighrose.com/cdn/shop/files/rose-oil-kelaat-mgouna.jpg",
            "description": "زيت ورد مركز فاخر يستخدم في التجميل والعلاج الطبيعي",
            "category": "Rose Products",
            "price": "150–350 درهم",
            "cooperative": "Rose Valley Collective",
            "roi": "18-22%"
        },
        {
            "title": "صابون الورد",
            "imageURL": "https://www.bioriental.com/cdn/shop/products/savon-rose-kelaat-mgouna.jpg",
            "description": "صابون طبيعي مصنوع يدوياً من الورد",
            "category": "Rose Products",
            "price": "15–30 درهم",
            "cooperative": "Rose Valley Collective",
            "roi": "18-22%"
        },
        {
            "title": "بتلات الورد المجففة",
            "imageURL": "https://www.bioriental.com/cdn/shop/products/boutons-rose-seches-mgouna.jpg",
            "description": "بتلات ورد مجففة تستخدم للشاي والتجميل",
            "category": "Rose Products",
            "price": "20–40 درهم",
            "cooperative": "Rose Valley Collective",
            "roi": "18-22%"
        },
        {
            "title": "تمر المجهول",
            "imageURL": "https://moroccanmedjooldates.com/wp-content/uploads/medjool-dates-errachidia-morocco.jpg",
            "description": "تمر فاخر من الرشيدية معروف بجودته العالية",
            "category": "Dates",
            "price": "60–150 درهم / 1كغ",
            "cooperative": "Date Palm Oasis",
            "roi": "19-23%"
        },
        {
            "title": "تمور متنوعة",
            "imageURL": "https://www.medjoolstar.com/images/mejhoul-dates-errachidia.jpg",
            "description": "مجموعة متنوعة من تمور تافيلالت الطبيعية",
            "category": "Dates",
            "price": "15–60 درهم / 1كغ",
            "cooperative": "Date Palm Oasis",
            "roi": "19-23%"
        },
        {
            "title": "عسل الزعتر",
            "imageURL": "https://mysources.fr/cdn/shop/products/miel-thym-sauvage-errachidia.jpg",
            "description": "عسل طبيعي من الزعتر البري في الرشيدية",
            "category": "Honey",
            "price": "60–120 درهم",
            "cooperative": "Tinghir Herbs",
            "roi": "20-24%"
        },
        {
            "title": "عسل السدر",
            "imageURL": "https://ahuney.fr/wp-content/uploads/miel-jujubier-errachidia-ziz.jpg",
            "description": "عسل سدر طبيعي عالي الجودة",
            "category": "Honey",
            "price": "100–250 درهم",
            "cooperative": "Tinghir Herbs",
            "roi": "20-24%"
        },
        {
            "title": "زيت الزعتر",
            "imageURL": "https://via.placeholder.com/300x240/FF6B35/ffffff?text=زيت+الزعتر",
            "description": "زيت طبيعي مستخرج من الزعتر يستخدم في العلاج",
            "category": "Essential Oils",
            "price": "40–80 درهم",
            "cooperative": "Tinghir Herbs",
            "roi": "20-24%"
        },
        {
            "title": "زيت إكليل الجبل",
            "imageURL": "https://via.placeholder.com/300x240/FF8C42/ffffff?text=زيت+إكليل",
            "description": "زيت عطري مفيد للشعر والصحة",
            "category": "Essential Oils",
            "price": "35–70 درهم",
            "cooperative": "Tinghir Herbs",
            "roi": "20-24%"
        },
        {
            "title": "سجادة أمازيغية",
            "imageURL": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Berber_carpet_Morocco.jpg/1200px-Berber_carpet_Morocco.jpg",
            "description": "سجادة تقليدية مصنوعة يدوياً من طرف حرفيين محليين",
            "category": "Handicrafts",
            "price": "300–3000 درهم",
            "cooperative": "Artisan Collective",
            "roi": "17-20%"
        },
        {
            "title": "مجوهرات أمازيغية",
            "imageURL": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Berber_jewelry_Morocco.jpg/1200px-Berber_jewelry_Morocco.jpg",
            "description": "مجوهرات فضية تقليدية بتصميم أمازيغي",
            "category": "Handicrafts",
            "price": "100–500 درهم",
            "cooperative": "Artisan Collective",
            "roi": "17-20%"
        },
        {
            "title": "الزعفران",
            "imageURL": "https://via.placeholder.com/300x240/FFA500/ffffff?text=الزعفران",
            "description": "زعفران طبيعي عالي الجودة من الجنوب المغربي",
            "category": "Spices",
            "price": "30–60 درهم / 1غ",
            "cooperative": "Spice Cooperative",
            "roi": "21-25%"
        },
        {
            "title": "نباتات طبية مجففة",
            "imageURL": "https://via.placeholder.com/300x240/FF6B35/ffffff?text=نباتات+طبية",
            "description": "مجموعة نباتات طبيعية تستخدم في العلاج التقليدي",
            "category": "Herbs",
            "price": "8–30 درهم",
            "cooperative": "Tinghir Herbs",
            "roi": "20-24%"
        }
    ]
};

// Function to get products by category
function getProductsByCategory(category) {
    return productsData.products.filter(product => product.category === category);
}

// Function to get all unique categories
function getAllCategories() {
    const categories = [...new Set(productsData.products.map(product => product.category))];
    return categories;
}

// Function to render products dynamically
function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map((product, index) => `
    <div class="product-card card-hover" data-aos="fade-up" data-aos-delay="${index * 50}" style="cursor: pointer;">
      <div class="product-image" style="background: linear-gradient(135deg, var(--primary-orange) 0%, var(--secondary-orange) 100%); position: relative; overflow: hidden;">
        ${product.imageURL && product.imageURL.includes('placeholder') === false 
          ? `<img src="${product.imageURL}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;">`
          : `<img src="${product.imageURL}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;">`
        }
      </div>
      <div class="product-info">
        <span style="font-size: 0.75rem; color: var(--primary-orange); font-weight: 600; text-transform: uppercase;">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-description">${product.description}</p>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <span class="product-price">${product.price}</span>
          <span class="product-badge">${product.roi}</span>
        </div>
        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 1rem;">By: ${product.cooperative}</p>
        <button class="btn-primary w-full" style="width: 100%;" data-en="View Product" data-ar="عرض المنتج" data-fr="Voir Produit" data-es="Ver Producto">View Product</button>
      </div>
    </div>
  `).join('');

  // Re-initialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { productsData, getProductsByCategory, getAllCategories, renderProducts };
}