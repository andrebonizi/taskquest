<script>
  import { map } from '../../data/icons';
</script>

<div class="map">
  <div class="floor far"></div>
  <p class="cloud s t-3 l-50">{map.cloud}</p>
  <p class="cloud l t-3 r-40">{map.cloud}</p>
  <p class="cloud m t-5 l-1">{map.cloud}</p>
  <p class="cloud s t-4 r-10">{map.cloud}</p>
  <p class="cloud m t-3 r-10">{map.cloud}</p>

  <p class="s t-20 l-50 further">{map.snowmountain}</p>
  <p class="s t-20 r-20 further">{map.mountain}</p>
  <p class="s t-20 l-10 further">{map.snowmountain}</p>
  <p class="s t-20 r-20 further">{map.mountain}</p>
  <p class="s t-20 l-30 far">{map.mountain}</p>
  <p class="s t-20 r-10 far">{map.mountain}</p>
  <p class="m t-20">{map.mountain}</p>
  <p class="m t-20 r-50">{map.mountain}</p>
  <p class="m t-20 r-20">{map.mountain}</p>
  <p class="xs t-30 r-10">{map.pine}</p>
  <p class="s t-30 l-10">{map.pine}</p>
  <p class="s t-30 l-20">{map.pine}</p>
  <p class="s t-30 l-30">{map.tree}</p>
  <p style="s t-30 l-0">{map.pine}</p>
  <p class="xs t-40 l-30">{map.rock}</p>
  <p class="s t-30 l-0">{map.tree}</p>
  <p class="m t-30 r-10">{map.pine}</p>
  <p class="m t-30 l-40">{map.tree}</p>
  <p class="m t-30 r-20">{map.pine}</p>
  <p class="m t-30 l-30">{map.pine}</p>
  <p class="s t-40 r-40">{map.rock}</p>
  <p class="l t-30 r-20">{map.pine}</p>
  <p class="l t-30 r-40">{map.pine}</p>
  <p class="l t-30 l-30">{map.pine}</p>
  <p class="l t-30 r-0">{map.tree}</p>
  <p class="s t-50 r-0">{map.rock}</p>
  <p class="m t-40 l-0">{map.tree}</p>
  <p class="m t-40 r-30">{map.tree}</p>
  <p class="s t-50 l-0">{map.rock}</p>
  <p class="xl t-30 l-0">{map.pine}</p>
  <p class="xl t-30 r-0">{map.pine}</p>
  <p class="xs t-60 l-10">{map.rock}</p>
  <p class="m t-60 r-0">{map.rock}</p>
</div>

<style>
  .map {
    z-index: 2;
    position: fixed;
    background-color: lightblue;
    background: linear-gradient(to top, white, steelblue);
    border-radius: 50px;
    width: 90vw;
    height: 100%;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    overflow: hidden;
  }
  .floor {
    position: fixed;
    background: linear-gradient(to top, brown, darkgreen);
    height: 70%;
    width: 100%;
    bottom: 0;
  }
  .further {
    filter: blur(5px);
  }
  .far {
    filter: blur(3px);
  }
  .map > p {
    position: fixed;
  }
  .cloud {
    filter: blur(7px);
  }
</style>
