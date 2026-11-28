<script>
  import { fly } from 'svelte/transition';
  import { bounceOut } from 'svelte/easing';

  export let life;

  const animation = { x: 5, duration: 200, easing: bounceOut, opacity: 1 };
</script>

<div class="life-bar">
  {#key life}
    <p class="heart">🫀</p>
    <progress in:fly={animation} value={life * 10} max="100" />
  {/key}
</div>

<style>
  .heart {
    font-size: 1.5rem;
    color: whitesmoke;
    z-index: 0;
  }
  .life-bar {
    font-size: 0.6rem;
    color: white;
    text-shadow: 2px 2px 5px black;
    width: 150px;
    height: 30px;
    display: flex;
    flex-direction: row;
    padding: 0;
    align-items: center;
    margin-top: 20px;
  }

  .life-bar > progress {
    border-radius: 20px;
    background-color: green;
  }

  progress::-webkit-progress-value {
    background: linear-gradient(red, black);
  }
  progress {
    width: 100px;
  }
</style>
