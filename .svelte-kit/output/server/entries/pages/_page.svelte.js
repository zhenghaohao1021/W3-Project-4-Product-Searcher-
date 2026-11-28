import { a3 as attr, e as escape_html, a4 as ensure_array_like } from "../../chunks/index.js";
function SearchBar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let searchQuery = "";
    $$renderer2.push(`<form class="search-form svelte-13fbzdw"><input type="text" class="search-input svelte-13fbzdw"${attr("value", searchQuery)} placeholder="Search for products..."/> <button type="submit" class="btn btn-primary svelte-13fbzdw">🔍 Search</button> <button type="button" class="btn btn-secondary svelte-13fbzdw">Clear</button></form>`);
  });
}
function ProductCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { product } = $$props;
    function wasPrice(product2) {
      return (product2.price / (1 - product2.discountPercentage / 100)).toFixed(2);
    }
    $$renderer2.push(`<div class="product-card svelte-1xkrnnk"><img${attr("src", product.thumbnail)}${attr("alt", product.title)} class="svelte-1xkrnnk"/> <div class="product-info svelte-1xkrnnk"><h3 class="svelte-1xkrnnk">${escape_html(product.title)}</h3> <div class="product-price svelte-1xkrnnk"><span class="current-price svelte-1xkrnnk">$${escape_html(product.price)}</span> <span class="original-price svelte-1xkrnnk">$${escape_html(wasPrice(product))}</span> <span class="discount svelte-1xkrnnk">${escape_html(Math.round(product.discountPercentage))}% OFF</span></div> <div class="product-rating svelte-1xkrnnk"><span class="rating-badge svelte-1xkrnnk">⭐ ${escape_html(product.rating)}</span> `);
    if (product.brand) {
      $$renderer2.push(`<!--[0--><span class="brand svelte-1xkrnnk">${escape_html(product.brand)}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div></div>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let products = [];
    $$renderer2.push(`<div class="container svelte-1uha8ag"><div class="header svelte-1uha8ag"><h1 class="svelte-1uha8ag">🛍️ Product Searcher</h1> <p>Discover great prices (you will connect the DummyJSON products API)</p></div> <div class="search-section svelte-1uha8ag">`);
    SearchBar($$renderer2);
    $$renderer2.push(`<!----> <p style="text-align: center; color: #666;"><em>Showing sample data. Replace with the real API in the TODO section below.</em></p></div> `);
    if (products.length === 0) {
      $$renderer2.push(`<!--[2--><div class="empty-state svelte-1uha8ag"><h3>🛍️ No products found</h3> <p>Try a different search term or clear your search to see all products.</p></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="product-grid svelte-1uha8ag"><!--[-->`);
      const each_array = ensure_array_like(products);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let product = each_array[$$index];
        ProductCard($$renderer2, { product });
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div> TODO 3-5: Create src/lib/SearchBar.svelte (input + Search/Clear buttons,
     tells its parent about a search through a callback prop) and
     src/lib/ProductCard.svelte (accepts a \`product\` prop and renders the existing
     card markup). Then import both here and replace the inline form + the
     \`<div class="product-card">…</div>\` block.
     Verify: +page.svelte no longer contains \`.search-input\` markup or
     \`.product-card\` markup directly.`);
  });
}
export {
  _page as default
};
