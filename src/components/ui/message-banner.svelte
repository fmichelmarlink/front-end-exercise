<script>
  /**
   * Type of the message banner, can be used to style differently
   * based on the type of message.
   * @type {'info' | 'warning' | 'error'}
   */
  export let type = "info"; // could be 'info', 'warning', 'error'
</script>

<div class={`message-banner ${type}`}>
  <slot>This is a message banner.</slot>
</div>

<style>
  .message-banner {
    padding: 1rem;
    border-radius: 4px;
    margin: 1rem 0;
    font-weight: bold;
  }

  .info {
    background-color: #e0f7fa;
    color: #006064;
  }

  .warning {
    background-color: #fff3e0;
    color: #ebbfa7;
  }

  .error {
    background-color: #ffebee;
    color: #b71c1c;
  }
</style>
