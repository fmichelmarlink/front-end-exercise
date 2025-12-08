<script>
  import "../app.css";
  import SHeader from "../components/s-header.svelte";

  export let title = "Wan web - l'internette de l'erope";
</script>

<div class="container">
  <SHeader {title} />

  <main class="content">
    <slot />
  </main>

  <footer>
    <p>&copy; 2025 Marlink</p>
  </footer>
</div>

<style>
  footer {
    background-color: #333;
    color: white;
    text-align: center;
    padding: 1rem;
  }

  main {
    padding: 2rem;
  }

  .container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    max-width: 100%;
  }

  .content {
    flex: 1;
  }
</style>
