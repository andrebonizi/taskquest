<script lang="ts">
  import type { Config as FirebaseConfig } from './interfaces/firebase';
  import type { FirebaseApp } from 'firebase/app';
  import type { Auth, NextOrObserver, User, UserInfo } from 'firebase/auth';
  import type { Firestore } from 'firebase/firestore';

  import Battle from './components/battle/Battle.svelte';
  import Inventory from './components/items/Inventory.svelte';
  import MusicButton from './components/MusicButton.svelte';
  import Store from './components/Store.svelte';
  import TaskList from './components/tasks/TaskList.svelte';
  import Status from './components/info/Status.svelte';
  import { initializeApp } from 'firebase/app';
  import {
    signin,
    signout,
    AUTH_PROVIDER,
    getFirebaseAuth,
  } from './firebase/auth';
  import { onAuthStateChanged } from 'firebase/auth';
  import { getFirestore } from 'firebase/firestore';
  import { initialItems } from './data/items';
  import { collapse } from './utils/collapse';
  import { getPlayer, setLocalPlayer } from './data/player';

  export let firebaseConfig: FirebaseConfig;

  let app: FirebaseApp;
  let auth: Auth;
  let db: Firestore;
  let battleOn: boolean = false;
  let loggedUser: UserInfo | null = null;

  $: taskLevel = 1;
  $: items = initialItems;
  $: hero = getPlayer();

  if (window.navigator.onLine) {
    if (firebaseConfig) {
      app = initializeApp(firebaseConfig);
      auth = getFirebaseAuth(app);
      db = getFirestore(app);
      onAuthStateChanged(auth, setUser as unknown as NextOrObserver<User>);
    }
  }

  function setUser(fbUser: NextOrObserver<User>): void {
    console.log('auth changed ', fbUser);

    if (!fbUser) return;
    handleUser(fbUser as unknown as UserInfo);
  }

  function handleUser(fbUser: UserInfo): void {
    console.log('DisplayName: ', fbUser.displayName);
    console.log('PhotoURL: ', fbUser.photoURL);

    loggedUser = fbUser;
    //setLocalUser(fbUser as unknown as User);
    //storeUser(db, fbUser);
  }

  function startBattle(event: CustomEvent): void {
    taskLevel = event.detail.level;
    battleOn = true;
  }

  function endBattle(event: CustomEvent): void {
    const { player } = event.detail;
    hero = player;
    battleOn = false;
  }

  function playerHit(event: CustomEvent) {
    const { damage } = event.detail;

    hero.life -= hero.guard && damage > hero.guard ? damage - hero.guard : 0;
    if (hero.life <= 0) {
      endBattle(event);
    }
  }

  function updateItems(event: CustomEvent): void {
    items = event.detail.items;
    hero.items = items;
    hero.gold = event.detail.gold;
  }

  function useItem(event: CustomEvent): void {
    const maxLife = hero.level * 10;
    hero.life += event.detail.life ? event.detail.life : 0;
    hero.life = hero.life >= maxLife ? maxLife : hero.life;
    setLocalPlayer(hero);
  }

  function updateStats() {
    //this is weird, but forces updates data on child components
    //console.log('item: ', event.detail.item);
    hero = hero;
    setLocalPlayer(hero);
  }
</script>

<!-- 
// TECHNICAL DEBT:

-Components with event triggers should be wrapped inside another component

-->
<main>
  {#if battleOn}
    <Battle
      level={taskLevel}
      {hero}
      on:endBattle={endBattle}
      on:playerHit={playerHit}
    />
  {/if}

  <div class="header">
    <Status user={loggedUser} {hero} />
    {#if window.navigator.onLine}
      <button
        class="auth-btn"
        on:click={() => {
          loggedUser ? signout(auth) : signin(auth, AUTH_PROVIDER);
        }}
      >
        <div class="door">🚪</div>
        <div class="label">{!loggedUser ? 'Login' : 'Logout'}</div>
      </button>
    {/if}
  </div>
  <div class="container">
    <div class="menu">
      <TaskList
        {hero}
        on:startBattle={startBattle}
        on:playerHit={playerHit}
        on:change={collapse}
      />
      <Inventory
        {hero}
        on:change={collapse}
        on:useItem={useItem}
        on:equipItem={updateStats}
      />
      <Store
        gold={hero.gold}
        {items}
        on:change={collapse}
        on:buy={updateItems}
      />
    </div>
    <MusicButton />
  </div>
</main>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Lobster&display=swap');

  main {
    text-align: left;
    padding: 0;
    margin: 0;
    height: 100vh;
    width: 100vw;
  }

  .menu {
    border-radius: 10px;
    border: 2px outset gray;
    font-family: 'Lobster';
    width: 100%;
    padding-bottom: 20px;
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 20px;
    height: fit-content;
  }

  .container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
  .door {
    position: absolute;
    z-index: 0;
    cursor: pointer;
    transform: scale(5);
    margin-top: 40%;
    filter: drop-shadow(black 1px 5px 6px);
  }
  .label {
    position: relative;
    font-family: 'Lobster';
    font-size: 10px;
    z-index: 1;
    text-shadow: 1px 5px black;
    margin-top: -10px;
  }
  .auth-btn {
    position: fixed;
    right: 1%;
    top: 3%;
    color: whitesmoke;
    width: min-content;
    cursor: pointer;
    border: none;
  }

  @media screen and (min-width: 800px) {
    .menu {
      flex-direction: row;
      align-items: flex-start;
      justify-content: space-around;
    }
  }
</style>
