<script>
  // ==================== IMPORTS ====================
  // ✅ WORKING: Core Svelte imports
  import { onMount } from 'svelte';
  import SearchBar from '$lib/SearchBar.svelte';
  import ProductCard from '$lib/ProductCard.svelte';

  // ⚠️ NOTE: Components will be created by students in TODO section

  // ==================== STATE VARIABLES ====================
  // ✅ WORKING: State management
  let searchQuery = $state('');
  let products = $state([]);
  let isLoading = $state(false);
  let errorMessage = $state('');

  async function loadProducts() {
    isLoading = true;
    errorMessage = '';

    try {
      const response = await fetch('https://dummyjson.com/products?limit=12');

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      products = data.products || [];
    } catch (err) {
      errorMessage = err instanceof Error
        ? err.message
        : 'Failed to load products. Please try again.';
      products = [];
    } finally {
      isLoading = false;
    }
  }

  // ==================== API INTEGRATION ====================
  async function searchProducts() {
    isLoading = true;
    errorMessage = '';

    const query = searchQuery.trim();
    const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=12`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      products = data.products || [];
    } catch (err) {
      errorMessage = err instanceof Error
        ? err.message
        : 'Failed to fetch products. Please try again.';
      products = [];
    } finally {
      isLoading = false;
    }
  }

  // ==================== LIFECYCLE ====================
  onMount(() => {
    loadProducts();
  });

  // ==================== EVENT HANDLERS ====================
  function handleSearchSubmit(query) {
    searchQuery = query;
    searchProducts();
  }

  function clearSearch() {
    searchQuery = '';
    loadProducts();
  }
</script>

<!-- ==================== STYLES ==================== -->

<!-- ==================== TEMPLATE ==================== -->
<!-- Verify: four sample products show on load; typing "lamp" and pressing Search narrows the grid to one card; Clear brings all four back. -->
<div class="container">
  <!-- Header -->
  <div class="header">
    <h1>🛍️ Product Searcher</h1>
    <p>Discover great prices (you will connect the DummyJSON products API)</p>
  </div>

  <!-- ✅ WORKING: Search Section -->
  <div class="search-section">
    <SearchBar onsearch={handleSearchSubmit} onclear={clearSearch} />
    <p style="text-align: center; color: #666;">
      <em>Showing sample data. Replace with the real API in the TODO section below.</em>
    </p>
  </div>

  <!-- ✅ WORKING: Conditional Rendering -->
  {#if isLoading}
    <div class="loading-container">
      <div class="spinner"></div>
      <p style="margin-top: 1rem; font-size: 1.2rem;">🔍 Searching for products...</p>
    </div>
  {:else if errorMessage}
    <div class="error-container">
      <h3>❌ Error Loading Products</h3>
      <p>{errorMessage}</p>
      <button
        class="btn btn-primary"
        onclick={() => searchQuery ? searchProducts() : loadProducts()}
        style="margin-top: 1rem;"
      >
        Try Again
      </button>
    </div>
  {:else if products.length === 0}
    <div class="empty-state">
      <h3>🛍️ No products found</h3>
      <p>Try a different search term or clear your search to see all products.</p>
    </div>
  {:else}
    <!-- ✅ WORKING: Product Grid with Iteration -->
    <div class="product-grid">
      {#each products as product (product.id)}
        <ProductCard {product} />
      {/each}
    </div>
  {/if}

</div>

<style>
  @import url("https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css");

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  /* TODO: Style the header section */
  .header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .header h1 {
    font-size: 3rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }

  .search-section {
    max-width: 600px;
    margin: 0 auto 2rem;
  }

  .btn {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }

  .btn-primary {
    background: #667eea;
    color: white;
  }

  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
  }

  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
  }

  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f4f6;
    border-top-color: #667eea;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .error-container {
    background: #fed7d7;
    border: 1px solid #fc8181;
    border-radius: 12px;
    padding: 2rem;
    text-align: center;
  }

  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: #999;
  }
</style>
