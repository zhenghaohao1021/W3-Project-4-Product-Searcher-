<script>
  let { onsearch, onclear } = $props();
  let searchQuery = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    onsearch(searchQuery);
  }

  function handleClear() {
    searchQuery = '';
    onclear();
  }
</script>

<form class="search-form" onsubmit={handleSubmit}>
  <input
    type="text"
    class="search-input"
    bind:value={searchQuery}
    placeholder="Search for products..."
  />
  <button type="submit" class="btn btn-primary">
    🔍 Search
  </button>
  <button type="button" class="btn btn-secondary" onclick={handleClear}>
    Clear
  </button>
</form>

<style>
  .search-form {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .search-input {
    flex: 1;
    padding: 12px 16px;
    font-size: 1.1rem;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    transition: border-color 0.2s;
  }

  .search-input:focus {
    outline: none;
    border-color: #667eea;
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
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .btn-primary {
    background: #667eea;
    color: white;
  }

  .btn-secondary {
    background: #6c757d;
    color: white;
  }
</style>
