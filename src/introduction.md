---
layout: default
---

<div class="slide-head compact-head">
  <div>
    <div class="eyebrow">Background · Authors</div>
    <h1>Authors</h1>
  </div>
</div>

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 1.75rem;">

<!-- 作者 1：Matthias Gehnen -->
  <section class="branch" style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 1.5rem 1.25rem;">
    <div style="width: 84px; height: 84px; border-radius: 9999px; overflow: hidden; border: 2px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; background: rgba(255,255,255,0.06);">
      <img src="/authors/gehnen.jpg" alt="Matthias Gehnen" style="width: 100%; height: 100%; object-fit: cover;" />
    </div>
    <h2 style="margin: 0 0 0.25rem 0; font-size: 1.25rem;">Matthias Gehnen</h2>
    <p class="suffix" style="font-weight: 600; margin-bottom: 0.75rem;">Postdoc, SDU</p>
    <div style="text-align: left; font-size: 0.85em; line-height: 1.45; width: 100%;">
      <div style="font-weight: 700; opacity: 0.7; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 0.35rem;">Selected Works</div>
      <ul style="padding-left: 1.1rem; margin: 0; display: flex; flex-direction: column; gap: 0.35rem;">
        <li><em>Online Unbounded Knapsack</em> (ToCS '25)</li>
        <li><em>Improved Results for Knapsack with Removal</em> (MFCS '26)</li>
      </ul>
    </div>
  </section>

  <!-- 作者 2：Kübra Güven -->
  <section class="branch" style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 1.5rem 1.25rem;">
    <div style="width: 84px; height: 84px; border-radius: 9999px; overflow: hidden; border: 2px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; background: rgba(255,255,255,0.06);">
      KG
    </div>
    <h2 style="margin: 0 0 0.25rem 0; font-size: 1.25rem;">Kübra Güven</h2>
    <p class="suffix" style="font-weight: 600; margin-bottom: 0.75rem;">Bachelor, RWTH Aachen</p>
    <div style="text-align: left; font-size: 0.85em; line-height: 1.45; width: 100%;">
      <div style="font-weight: 700; opacity: 0.7; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 0.35rem;">Selected Works</div>
      <ul style="padding-left: 1.1rem; margin: 0; display: flex; flex-direction: column; gap: 0.35rem;">
        <li><em>Improved Results for Knapsack with Removal</em> (MFCS '26)</li>
        <li><em>Online Knapsack with Removal &amp; Predictions</em> (RWTH '25)</li>
      </ul>
    </div>
  </section>

  <!-- 作者 3：Moritz Stocker -->
  <section class="branch" style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 1.5rem 1.25rem;">
    <div style="width: 84px; height: 84px; border-radius: 9999px; overflow: hidden; border: 2px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; background: rgba(255,255,255,0.06);">
      <img src="/authors/stocker.jpg" alt="Moritz Stocker" style="width: 100%; height: 100%; object-fit: cover;" />
    </div>
    <h2 style="margin: 0 0 0.25rem 0; font-size: 1.25rem;">Moritz Stocker</h2>
    <p class="suffix" style="font-weight: 600; margin-bottom: 0.75rem;">PhD, ETH Zürich</p>
    <div style="text-align: left; font-size: 0.85em; line-height: 1.45; width: 100%;">
      <div style="font-weight: 700; opacity: 0.7; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 0.35rem;">Selected Works</div>
      <ul style="padding-left: 1.1rem; margin: 0; display: flex; flex-direction: column; gap: 0.35rem;">
        <li><em>Online Unbounded Knapsack</em> (ToCS '25)</li>
        <li><em>Advice Complexity of Online Knapsack</em> (WAOA / Theor. CS)</li>
      </ul>
    </div>
  </section>

</div>

<!-- 这篇论文由长期研究在线背包问题的两个欧洲算法团队（RWTH Aachen 与 ETH Zürich，此前刚合作过 Online Unbounded Knapsack）联手完成，首次把 Unbounded 和 Removal 两个经典模型结合到了一起
德国亚琛工业大学（现南丹麦大学）的 Matthias Gehnen， Kübra Güven
瑞士苏黎世联邦理工学院的 Moritz Stocker
-->
---

<div class="slide-head">
  <div class="section-no">Problem introduction</div>
    <h1>Stealing From the Dragon’s Hoard</h1>

<div class="hoard-sequence" style="margin-top: 2.5rem;">
    <section>
      <h2>Silver coins</h2>
      <p>Value 1 per coin</p>
      <div class="hoard-packing" role="img" aria-label="Five silver coins each weighing 0.2 fill the bag">
        <span class="silver">0.2</span><span class="silver">0.2</span><span class="silver">0.2</span><span class="silver">0.2</span><span class="silver">0.2</span>
      </div>
    </section>
    <span class="hoard-arrow" aria-hidden="true">→</span>
    <section>
      <h2>Gold bars</h2>
      <p>Value 3 per bar</p>
      <div class="hoard-packing" role="img" aria-label="Two gold bars each weighing 0.5 fill the bag">
        <span class="gold-bar">0.5</span><span class="gold-bar">0.5</span>
      </div>
    </section>
    <span class="hoard-arrow" aria-hidden="true">→</span>
    <section>
      <h2>Gem</h2>
      <p>Value 7</p>
      <div class="hoard-packing" role="img" aria-label="A gem weighing 0.8 leaves 0.2 unused">
        <span class="gem">0.8</span><span class="free-space">0.2</span>
      </div>
    </section>
  </div>

  <div class="story-outcome" style="margin-top: 4rem;">
    <p><strong>This case earns 7.</strong><br>The gem leaves 0.2 capacity free. The coins were discarded when the gold arrived.</p>
    <p><strong>Offline optimal is 8.</strong><br>Keep one silver coin for the gem. Their weights sum to 1.</p>
  </div>
</div>

<!--
**00:25–01:10 · 00:45**

先讲完整问题。每次到达一种有重量和价值的物品，背包容量为 1，目标是让输入结束时的总价值最大。图中的数字是讲解用的例子。沿箭头读一次可能的决策：五枚银币值 5，两块金块值 6，换成宝石后值 7。余下 0.2 正好能放一枚银币，可银币在换金块时就已丢弃。提前知道会有宝石的人可以保留一枚银币，最后拿到价值 8。
-->
---

<header class="slide-head">
  <h1>Three rules of the model</h1>
</header>

<div class="grid-3 keyword-rules" style="margin-top: 4rem;">
  <section>
    <h2>Online</h2>
    <p>Future arrivals and the stopping time are unknown. You can take new copies only from the current arrival.</p>
  </section>
  <section>
    <h2>Unbounded</h2>
    <p>Each arrival offers unlimited copies of its type. Choose how many to take, subject to capacity.</p>
  </section>
  <section>
    <h2>With removal</h2>
    <p>Discard packed items for free. Discarded copies cannot be retrieved from an earlier arrival.</p>
  </section>
</div>

<section class="arrival-update" style="margin-top: 4rem;" v-click>
  <h2>When the gem arrives</h2>
  <div class="hoard-sequence update-sequence">
    <div>
      <h3>Two gold bars in the bag</h3>
      <div class="hoard-packing" role="img" aria-label="The two gold bars occupy the entire bag">
        <span class="gold-bar">0.5</span><span class="gold-bar">0.5</span>
      </div>
    </div>
    <span class="hoard-arrow" aria-hidden="true">→</span>
    <div>
      <h3>Remove both bars</h3>
      <div class="hoard-packing" role="img" aria-label="The whole bag is now empty">
        <span class="free-space">1.0 free</span>
      </div>
    </div>
    <span class="hoard-arrow" aria-hidden="true">→</span>
    <div>
      <h3>Pack the gem</h3>
      <div class="hoard-packing" role="img" aria-label="The gem occupies 0.8 and leaves 0.2 free">
        <span class="gem">0.8</span><span class="free-space">0.2</span>
      </div>
    </div>
  </div>
  <!-- <p class="caption update-note">The paper describes one add-then-remove update. Capacity is checked on the resulting packing. </p> -->
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**01:10–02:05 · 00:55**

把标题中的三个词拆开讲。Online 指前缀已知、未来和终止时间未知，只能在当前到达时取新副本。Unbounded 指每种物品有任意多份可取，仍受容量限制。With removal 指袋内的旧副本可以免费丢弃。接着沿图指一次实际操作：看见宝石，取出两块金块，再放入宝石。论文在预备知识里用先加入再移除来描述同一次状态更新。只要最终状态相同且可行，先取出不保留的旧副本，再放进决定保留的新副本，就得到同一个结果。
-->