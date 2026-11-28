<script>
  let { product } = $props();

  function wasPrice(product) {
    return (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
  }
</script>

<div class="product-card">
  <img src={product.thumbnail} alt={product.title} />

  <div class="product-info">
    <h3>{product.title}</h3>

    <div class="product-price">
      <span class="current-price">${product.price}</span>
      <span class="original-price">${wasPrice(product)}</span>
      <span class="discount">
        {Math.round(product.discountPercentage)}% OFF
      </span>
    </div>

    <div class="product-rating">
      <span class="rating-badge">⭐ {product.rating}</span>
      {#if product.brand}
        <span class="brand">{product.brand}</span>
      {/if}
    </div>
  </div>
</div>

<style>
  .product-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }

  .product-card img {
    width: 100%;
    height: 350px;
    object-fit: cover;
  }

  .product-info {
    padding: 1.5rem;
  }

  .product-info h3 {
    font-size: 1.3rem;
    margin: 0 0 0.5rem 0;
    color: #333;
  }

  .product-price {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    margin: 0.5rem 0;
  }

  .current-price {
    font-size: 1.5rem;
    font-weight: bold;
    color: #48bb78;
  }

  .original-price {
    font-size: 1rem;
    text-decoration: line-through;
    color: #999;
  }

  .discount {
    color: #48bb78;
    font-weight: bold;
  }

  .product-rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  .rating-badge {
    background: #667eea;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.85rem;
  }

  .brand {
    color: #667eea;
    font-weight: bold;
  }
</style>
