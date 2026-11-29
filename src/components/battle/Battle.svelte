<script lang="ts">
  import type { Player } from '../../interfaces/user';

  import { fly } from 'svelte/transition';
  import { bounceOut } from 'svelte/easing';
  import { onMount, onDestroy, createEventDispatcher } from 'svelte';
  import { clock } from '../../data/icons';
  import { enemies } from '../../data/enemies';
  import { damage, quickTiming, shake, slowTiming } from '../../data/animation';
  import Background from './Background.svelte';

  export let level = 1;
  export let hero: Player;

  const dispatch = createEventDispatcher();
  const CLOCK_HOURS = 12;
  const CLOCK_SPEED = 200;

  let count: number = CLOCK_HOURS;
  let timer: NodeJS.Timeout;
  let attackBtn: HTMLButtonElement;
  let monster: HTMLDivElement;

  $: trigger = false;
  $: enemy = { life: 10 * level, power: 1 * level, speed: 1 * level };

  function startTimer() {
    trigger = true;
    return setTimeout(function () {
      count -= 1;
      if (count <= 0) {
        enemyAttack();
      }
      return enemy.life <= 0 ? clearTimeout(timer) : startTimer();
    }, CLOCK_SPEED);
  }

  function move(node: HTMLButtonElement) {
    if (node) {
      node.style.top = Math.random() * (window.innerHeight / 2) + 'px';
      node.style.left = Math.random() * (window.innerWidth / 2) + 'px';
    }
  }

  function switchTrigger() {
    trigger = !trigger;
  }

  function playerAttack() {
    monster.animate(damage, quickTiming);
    enemy.life = enemy.life - hero.power;
    switchTrigger();
    resetCount();
  }

  function enemyAttack() {
    monster.animate(shake, slowTiming);
    dispatch('playerHit', { damage: enemy.power });
    hero.life -= enemy.power - hero.guard;
    move(attackBtn);
    resetCount();
  }

  function resetCount() {
    count = CLOCK_HOURS;
  }

  function gainXp() {
    hero.xp += level * 3;
    if (hero.xp >= 100) {
      hero.level++;
      hero.xp = 0;
    }
  }

  function finishBattle() {
    clearTimeout(timer);
    if (hero.life > 0) {
      hero.gold += level;
      gainXp();
    } else {
      hero.life = hero.maxLife;
      hero.gold = 0;
    }
    dispatch('endBattle', { player: hero });
  }

  onMount(() => (timer = startTimer()));
  onDestroy(() => clearTimeout(timer));
</script>

<div class="background">
  {#if hero.life <= 0}
    <button class="btn" on:click={finishBattle}>💀 ...Game Over... 💀</button>
  {:else}
    <div>
      <Background />
    </div>
    <div class="container">
      {#if enemy.life <= 0}
        <div class="battle-reward">
          <h1>You win! 🎉</h1>
          <h1>Got {level} money! 💵</h1>
          <button class="btn" on:click={finishBattle}> All right! </button>
        </div>
      {:else}
        <div class="health-bars">
          <div>
            Monster:
            {enemy.life}
            <br />💀
            {#key enemy.life}
              <progress
                in:fly={{ x: 5, duration: 200, easing: bounceOut, opacity: 1 }}
                value={enemy.life}
                max={10 * level}
              />
            {/key}
            {#key count}{clock[count] ? clock[count] : ''}{/key}
          </div>
        </div>
        <div class="monster" bind:this={monster}>
          {enemies[level - 1].icon}
        </div>
        {#if trigger}
          <button
            class="btn"
            use:move
            on:click={playerAttack}
            bind:this={attackBtn}
          >
            🎯Hit!
          </button>
        {/if}
      {/if}
    </div>
  {/if}
</div>

<style>
  .health-bars {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
  }
  .battle-reward {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    height: 100%;
    color: white;
    text-shadow: 1px 3px 5px black;
  }
  .btn {
    font-size: 1.5rem;
    border-style: outset;
    position: absolute;
    background: linear-gradient(to top, transparent, lightblue, transparent);
    width: 100px;
    opacity: 0.8;
    display: flex;
    justify-content: space-around;
    border-radius: 50px;
  }
  .background {
    position: fixed;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.2);
    z-index: 10;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
  }
  .container {
    position: relative;
    background: rgba(0, 0, 0, 0.4);
    padding: 20px;
    border: 1px outset black;
    border-radius: 50px;
    height: 100%;
    width: 100%;
    z-index: 2;
    opacity: 1;
  }
  .monster {
    position: absolute;
    transform: translateX(-50%) translateY(-50%);
    top: 80%;
    left: 50%;
    font-size: 15rem;
  }

  @media screen and (max-width: 800px) {
    .container {
      padding: 0;
      width: 90%;
      height: 100%;
    }

    .monster {
      position: absolute;
      top: 80%;
      left: 50%;
      transform: translateX(-50%) translateY(-70%);
      font-size: 13rem;
    }
  }
</style>
