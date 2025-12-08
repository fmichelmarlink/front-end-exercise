<script>
  export let title = "Default Title";
</script>

<header>
  <div class="logo">{title}</div>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    background-color: #333;
    color: white;
  }

  header {
    font-size: 1.5rem;
  }

  header > div {
    text-align: left;
    border-right: solid white 1px;
    padding: 1rem 0.5rem;
  }

  .logo {
    font-weight: bold;
  }

  nav {
    display: flex;
  }

  nav a {
    display: inline-flex;
    padding: 1rem;
    color: white;
    text-decoration: none;
    font-size: 1rem;
  }

  nav a:hover {
    text-decoration: underline;
  }
</style>
