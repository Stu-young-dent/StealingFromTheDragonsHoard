---
theme: default
layout: default
title: "Stealing from the Dragon's Hoard"
titleTemplate: "%s"
info: |
  A 40-minute academic presentation on Online Unbounded Knapsack with Removal,
  based on Gehnen, Güven, and Stocker, arXiv:2509.19914v3.
colorSchema: light
aspectRatio: 16/9
canvasWidth: 1280
transition: fade
htmlAttrs:
  lang: en
  dir: ltr
---

<div class="hoard-cover">
  <div class="cover-copy">
    <h1>Stealing from the<br><span>Dragon's Hoard</span></h1>
    <p class="cover-subtitle">Online Unbounded Knapsack with Removal</p>
    <div class="rule"></div>
    <p class="cover-meta">Matthias Gehnen · Kübra Güven · Moritz Stocker<br>
      <a href="https://doi.org/10.4230/LIPIcs.STACS.2026.43">STACS 2026</a> · <a href="https://arxiv.org/abs/2509.19914v3">arXiv:2509.19914v3</a></p>
  </div>
</div>

<!--
**00:00–00:25 · 00:25**

交代论文题目、三位作者和 arXiv v3。用一句话给出贯穿报告的问题：物品只能在到达时装入，但旧物品随时能丢。在线算法能把最终收益做到离线最优的多少？先让听众跟随龙穴的故事进入模型。
-->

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
  <!-- <p class="lead">Item types arrive one at a time, each with a weight and a value. Keep the packing within capacity 1 and maximize its value when arrivals stop.</p> -->

  <!-- <p class="example-key">One possible run in the dragon’s hoard. Block widths show weights.</p> -->
  <div class="hoard-sequence">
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

  <div class="story-outcome">
    <p><strong>This case earns 7.</strong><br>The gem leaves 0.2 capacity free. The coins were discarded when the gold arrived.</p>
    <p><strong>Offline optimal is 8.</strong><br>Keep one silver coin for the gem. Their weights sum to 1.</p>
  </div>
</div>

<!--
**00:25–01:10 · 00:45**

先讲完整问题。每次到达一种有重量和价值的物品，背包容量为 1，目标是让输入结束时的总价值最大。图中的数字是讲解用的例子。沿箭头读一次可能的决策：五枚银币值 5，两块金块值 6，换成宝石后值 7。余下 0.2 正好能放一枚银币，可银币在换金块时就已丢弃。提前知道会有宝石的人可以保留一枚银币，最后拿到价值 8。
-->

---

<div class="section-band">Related work</div>

<header class="slide-head">
  <h1>Related work</h1>
</header>

<div style="display: flex; flex-direction: column; gap: 1.5rem;">
  <section>
    <h2>Online Unbounded Knapsack <a href="#ref-1" class="citation ref-box" data-ref="1"></a></h2>
    <p>Take any number of copies at each arrival. Packed items stay in the bag.</p>
    <p>Best deterministic ratio ($v=w$) is $2$ <a href="#ref-1" class="citation ref-box" data-ref="1"></a>.</p>
  </section>
  <section>
    <h2>Online Knapsack with Removal <a href="#ref-2" class="citation ref-box" data-ref="2"></a></h2>
    <p>Take at most one copy at each arrival. Discard packed items for free.</p>
    <p>Best deterministic ratio ($v=w$) is $\varphi\approx1.618$ <a href="#ref-2" class="citation ref-box" data-ref="2"></a>.</p>
  </section>
</div>
<p class="related-result">On general inputs, only the combined model has a finite deterministic competitive ratio <a href="#ref-1" class="citation ref-box" data-ref="1"></a><a href="#ref-5" class="citation ref-box" data-ref="5"></a>.</p>

<!-- <section class="related-reading">
  <h2>References</h2>
  <ul class="grid-2 related-papers">
    <li>
      <a href="https://link.springer.com/article/10.1007/s00224-025-10215-0" target="_blank" rel="noopener">Online Unbounded Knapsack</a>
      <span>Böckenhauer et al. (2025)</span>
    </li>
    <li>
      <a href="https://link.springer.com/chapter/10.1007/3-540-45465-9_26" target="_blank" rel="noopener">Removable Online Knapsack Problems</a>
      <span>Iwama &amp; Taketomi (2002)</span>
    </li>
    <li>
      <a href="https://doi.org/10.1016/j.ipl.2010.08.013" target="_blank" rel="noopener">Online Knapsack with Resource Augmentation</a>
      <span>Iwama &amp; Zhang (2010)</span>
    </li>
    <li>
      <a href="https://doi.org/10.1016/j.tcs.2014.10.017" target="_blank" rel="noopener">Randomized Algorithms for Online Knapsack Problems</a>
      <span>Han, Kawase &amp; Makino (2015)</span>
    </li>
    <li>
      <a href="https://www.research-collection.ethz.ch/items/bb9a5d4b-5bf4-467e-a8d8-8e8688bcb4a8" target="_blank" rel="noopener">Untrusted Predictions for Knapsack Problem Variants</a>
      <span>Hächler (2025), ETH Zurich thesis</span>
    </li>
  </ul>
</section> -->

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**04:20–05:15 · 00:55**

先对照两种早先模型。Unbounded 可以在到达时重复装入，但之后不能移除，等比例确定性比 2 来自 Böckenhauer 等。0–1 with removal 每次到达只提供一件，却可以丢弃袋中物品，等比例确定性比 φ 来自 Iwama 和 Taketomi。两种模型在一般确定性情形都没有有限竞争比，这就引出本文结合两条规则后发生的变化。各论文可从题名点开。
-->
<style>
/* 自动渲染方框引用编号 [1], [2]... 并保持原 .citation 视觉风格 */
a.ref-box {
  display: inline-block;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

a.ref-box::after {
  content: "[" attr(data-ref) "]";
}

/* 鼠标悬停时的轻微高亮反馈 */
a.ref-box:hover {
  opacity: 0.8;
  text-decoration: underline;
}

/* 参考文献列表自动按顺序生成 [1] ~ [5] */
ol.ref-list {
  list-style: none;
  padding-left: 0;
  counter-reset: bib-item;
}
ol.ref-list li {
  counter-increment: bib-item;
  padding-left: 2.2rem;
  text-indent: -2.2rem;
}
ol.ref-list li::before {
  content: "[" counter(bib-item) "] ";
  font-weight: 700;
}
</style>

---

<div class="slide-head compact-head">
  <div>
    <div class="eyebrow">Table 1 · Gehnen, Güven &amp; Stocker</div>
    <h1>Competitive ratios across the three models</h1>
  </div>
</div>

<div class="table-wrap comparison-table">
<table>
  <thead>
    <tr>
      <th rowspan="2">Variant</th>
      <th colspan="2">Unbounded with Removal</th>
      <th colspan="2">Unbounded <a id="cite-1" href="#ref-1" class="citation ref-box" data-ref="1"></a></th>
      <th colspan="2">With Removal</th>
    </tr>
    <tr>
      <th>lower bound</th>
      <th>upper bound</th>
      <th>l.b.</th>
      <th>u.b.</th>
      <th>l.b.</th>
      <th>u.b.</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>prop. det.</td>
      <td>$3/2$ <span class="citation">(Lemma 3)</span></td>
      <td>$3/2$ <span class="citation">(Lemma 2)</span></td>
      <td colspan="2">$2$</td>
      <td colspan="2">$1.618$ <a id="cite-2" href="#ref-2" class="citation ref-box" data-ref="2"></a></td>
    </tr>
    <tr>
      <td>prop. rand.</td>
      <td>$6/5$ <span class="citation">(Lemma 4)</span></td>
      <td>$4/3$ <span class="citation">(Thm. 1)</span></td>
      <td>$1.6931$</td>
      <td>$1.7353$</td>
      <td>$1.2695$ <a id="cite-3" href="#ref-3" class="citation ref-box" data-ref="3"></a></td>
      <td>$10/7$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
    </tr>
    <tr>
      <td>general det.</td>
      <td class="emphasis-row">$S_\infty$ <span class="citation">(Thm. 3)</span></td>
      <td class="emphasis-row">$S_\infty$ <span class="citation">(Thm. 2)</span></td>
      <td colspan="2">$\infty$</td>
      <td colspan="2">$\infty$ <a id="cite-5" href="#ref-5" class="citation ref-box" data-ref="5"></a></td>
    </tr>
    <tr>
      <td>general rand.</td>
      <td>$6/5$ <span class="citation">(Lemma 4)</span></td>
      <td>$S_\infty$ <span class="citation">(Thm. 2)</span></td>
      <td colspan="2">$\infty$</td>
      <td>$1.3679$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
      <td>$2$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
    </tr>
  </tbody>
</table>
</div>

<div class="table-notes">
  <p><strong>$S_\infty\approx1.6910$</strong>, which was previously shown to be the (asymptotic) competitive ratio of the Harmonic algorithm for Bin-Packing <a id="cite-6" href="#ref-6" class="citation ref-box" data-ref="6"></a></p>
   <!-- A merged cell gives an exact ratio or indicates that no finite ratio exists. -->
  <!-- <p>General randomized bounds are inherited from the proportional lower bound and deterministic upper bound.</p> -->
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**05:15–06:30 · 01:15**

先按列读模型，再按行读等比例/一般与确定性/随机化。合并格表示确切值或无有限比。着重对照三行：等比例确定性的 3/2，等比例随机化的 6/5 到 4/3，以及一般确定性的 S∞。最后一行的两个端点分别继承等比例的下界与一般确定性的上界。
-->

<style>
/* 自动渲染方框引用编号 [1], [2]... 并保持原 .citation 视觉风格 */
a.ref-box {
  display: inline-block;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

a.ref-box::after {
  content: "[" attr(data-ref) "]";
}

/* 鼠标悬停时的轻微高亮反馈 */
a.ref-box:hover {
  opacity: 0.8;
  text-decoration: underline;
}

/* 参考文献列表自动按顺序生成 [1] ~ [5] */
ol.ref-list {
  list-style: none;
  padding-left: 0;
  counter-reset: bib-item;
}
ol.ref-list li {
  counter-increment: bib-item;
  padding-left: 2.2rem;
  text-indent: -2.2rem;
}
ol.ref-list li::before {
  content: "[" counter(bib-item) "] ";
  font-weight: 700;
}
</style>

---
layout: default
---

# References

<ol class="ref-list text-lg space-y-4 leading-relaxed">
  <li id="ref-1">H.-J. Böckenhauer, M. Gehnen, J. Hromkovič, R. Klasing, D. Komm, H. Lotze, D. Mock, P. Rossmanith, and M. Stocker. <em>Online unbounded knapsack</em>. Theory of Computing Systems, 69(1):1–25, 2025. <a href="#cite-1" class="text-xs opacity-60">↩</a></li>
  <li id="ref-2">K. Iwama and S. Taketomi. <em>Removable online knapsack problems</em>. In ICALP 2002, LNCS 2380, pp. 293–305. Springer, 2002. <a href="#cite-2" class="text-xs opacity-60">↩</a></li>
  <li id="ref-3">V. Hächler. <em>Untrusted predictions for knapsack problem variants</em>. Bachelor's Thesis, ETH Zurich, 2025. <a href="#cite-3" class="text-xs opacity-60">↩</a></li>
  <li id="ref-4">X. Han, Y. Kawase, and K. Makino. <em>Randomized algorithms for online knapsack problems</em>. Theoretical Computer Science, 562:395–405, 2015. <a href="#cite-4" class="text-xs opacity-60">↩</a></li>
  <li id="ref-5">K. Iwama and G. Zhang. <em>Online knapsack with resource augmentation</em>. Information Processing Letters, 110(22):1016–1020, 2010. <a href="#cite-5" class="text-xs opacity-60">↩</a></li>
  <li id="ref-6">C. C. Lee and D. T. Lee. <em>A simple on-line bin-packing algorithm</em>. Journal of the ACM, 32(3):562–572, 1985. <a href="#cite-6" class="text-xs opacity-60">↩</a></li>
</ol>


---

<header class="slide-head">
  <h1>Three rules of the model</h1>
</header>

<div class="grid-3 keyword-rules">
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

<section class="arrival-update">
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
  <p class="caption update-note">The paper describes one add-then-remove update. Capacity is checked on the resulting packing. </p>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**01:10–02:05 · 00:55**

把标题中的三个词拆开讲。Online 指前缀已知、未来和终止时间未知，只能在当前到达时取新副本。Unbounded 指每种物品有任意多份可取，仍受容量限制。With removal 指袋内的旧副本可以免费丢弃。接着沿图指一次实际操作：看见宝石，取出两块金块，再放入宝石。论文在预备知识里用先加入再移除来描述同一次状态更新。只要最终状态相同且可行，先取出不保留的旧副本，再放进决定保留的新副本，就得到同一个结果。
-->

---

<div class="section-band">Related work</div>

<header class="slide-head">
  <h1>Related work</h1>
</header>

<div style="display: flex; flex-direction: column; gap: 1.5rem;">
  <section>
    <h2>Online Unbounded Knapsack <a href="#ref-1" class="citation ref-box" data-ref="1"></a></h2>
    <p>Take any number of copies at each arrival. Packed items stay in the bag.</p>
    <p>Best deterministic ratio ($v=w$) is $2$ <a href="#ref-1" class="citation ref-box" data-ref="1"></a>.</p>
  </section>
  <section>
    <h2>Online Knapsack with Removal <a href="#ref-2" class="citation ref-box" data-ref="2"></a></h2>
    <p>Take at most one copy at each arrival. Discard packed items for free.</p>
    <p>Best deterministic ratio ($v=w$) is $\varphi\approx1.618$ <a href="#ref-2" class="citation ref-box" data-ref="2"></a>.</p>
  </section>
</div>
<p class="related-result">On general inputs, only the combined model has a finite deterministic competitive ratio <a href="#ref-1" class="citation ref-box" data-ref="1"></a><a href="#ref-5" class="citation ref-box" data-ref="5"></a>.</p>


<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**04:20–05:15 · 00:55**

先对照两种早先模型。Unbounded 可以在到达时重复装入，但之后不能移除，等比例确定性比 2 来自 Böckenhauer 等。0–1 with removal 每次到达只提供一件，却可以丢弃袋中物品，等比例确定性比 φ 来自 Iwama 和 Taketomi。两种模型在一般确定性情形都没有有限竞争比，这就引出本文结合两条规则后发生的变化。各论文可从题名点开。
-->
<style>
/* 自动渲染方框引用编号 [1], [2]... 并保持原 .citation 视觉风格 */
a.ref-box {
  display: inline-block;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

a.ref-box::after {
  content: "[" attr(data-ref) "]";
}

/* 鼠标悬停时的轻微高亮反馈 */
a.ref-box:hover {
  opacity: 0.8;
  text-decoration: underline;
}

/* 参考文献列表自动按顺序生成 [1] ~ [5] */
ol.ref-list {
  list-style: none;
  padding-left: 0;
  counter-reset: bib-item;
}
ol.ref-list li {
  counter-increment: bib-item;
  padding-left: 2.2rem;
  text-indent: -2.2rem;
}
ol.ref-list li::before {
  content: "[" counter(bib-item) "] ";
  font-weight: 700;
}
</style>

---

<div class="slide-head compact-head">
  <div>
    <div class="eyebrow">Table 1 · Gehnen, Güven &amp; Stocker</div>
    <h1>Competitive ratios across the three models</h1>
  </div>
</div>

<div class="table-wrap comparison-table">
<table>
  <thead>
    <tr>
      <th rowspan="2">Variant</th>
      <th colspan="2">Unbounded with Removal</th>
      <th colspan="2">Unbounded <a id="cite-1" href="#ref-1" class="citation ref-box" data-ref="1"></a></th>
      <th colspan="2">With Removal</th>
    </tr>
    <tr>
      <th>lower bound</th>
      <th>upper bound</th>
      <th>l.b.</th>
      <th>u.b.</th>
      <th>l.b.</th>
      <th>u.b.</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>prop. det.</td>
      <td>$3/2$ <span class="citation">(Lemma 3)</span></td>
      <td>$3/2$ <span class="citation">(Lemma 2)</span></td>
      <td colspan="2">$2$</td>
      <td colspan="2">$1.618$ <a id="cite-2" href="#ref-2" class="citation ref-box" data-ref="2"></a></td>
    </tr>
    <tr>
      <td>prop. rand.</td>
      <td>$6/5$ <span class="citation">(Lemma 4)</span></td>
      <td>$4/3$ <span class="citation">(Thm. 1)</span></td>
      <td>$1.6931$</td>
      <td>$1.7353$</td>
      <td>$1.2695$ <a id="cite-3" href="#ref-3" class="citation ref-box" data-ref="3"></a></td>
      <td>$10/7$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
    </tr>
    <tr>
      <td>general det.</td>
      <td class="emphasis-row">$S_\infty$ <span class="citation">(Thm. 3)</span></td>
      <td class="emphasis-row">$S_\infty$ <span class="citation">(Thm. 2)</span></td>
      <td colspan="2">$\infty$</td>
      <td colspan="2">$\infty$ <a id="cite-5" href="#ref-5" class="citation ref-box" data-ref="5"></a></td>
    </tr>
    <tr>
      <td>general rand.</td>
      <td>$6/5$ <span class="citation">(Lemma 4)</span></td>
      <td>$S_\infty$ <span class="citation">(Thm. 2)</span></td>
      <td colspan="2">$\infty$</td>
      <td>$1.3679$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
      <td>$2$ <a id="cite-4" href="#ref-4" class="citation ref-box" data-ref="4"></a></td>
    </tr>
  </tbody>
</table>
</div>

<div class="table-notes">
  <p><strong>$S_\infty\approx1.6910$</strong>, which was previously shown to be the (asymptotic) competitive ratio of the Harmonic algorithm for Bin-Packing <a id="cite-6" href="#ref-6" class="citation ref-box" data-ref="6"></a></p>
   <!-- A merged cell gives an exact ratio or indicates that no finite ratio exists. -->
  <!-- <p>General randomized bounds are inherited from the proportional lower bound and deterministic upper bound.</p> -->
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**05:15–06:30 · 01:15**

先按列读模型，再按行读等比例/一般与确定性/随机化。合并格表示确切值或无有限比。着重对照三行：等比例确定性的 3/2，等比例随机化的 6/5 到 4/3，以及一般确定性的 S∞。最后一行的两个端点分别继承等比例的下界与一般确定性的上界。
-->

<style>
/* 自动渲染方框引用编号 [1], [2]... 并保持原 .citation 视觉风格 */
a.ref-box {
  display: inline-block;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

a.ref-box::after {
  content: "[" attr(data-ref) "]";
}

/* 鼠标悬停时的轻微高亮反馈 */
a.ref-box:hover {
  opacity: 0.8;
  text-decoration: underline;
}

/* 参考文献列表自动按顺序生成 [1] ~ [5] */
ol.ref-list {
  list-style: none;
  padding-left: 0;
  counter-reset: bib-item;
}
ol.ref-list li {
  counter-increment: bib-item;
  padding-left: 2.2rem;
  text-indent: -2.2rem;
}
ol.ref-list li::before {
  content: "[" counter(bib-item) "] ";
  font-weight: 700;
}
</style>

---

<header class="slide-head">
  <h1>Preliminaries</h1>
</header>

<section class="model-input">
  <p><strong>Input.</strong> $I=(x_1,\ldots,x_n)$, where each $x=(w(x),v(x))$ has $0&lt;w(x)\le 1$ and $v(x)>0$.</p>
  <p>After arrival $t$, the multiset $S_t$ holds the old copies we keep and the new copies of $x_t$ we take.</p>
  <div class="grid-2 plain-columns model-criteria">
    <section>
      <h2>Capacity at each arrival</h2>
      $$w(S_t)=\sum_{x\in S_t}w(x)\le 1.$$
    </section>
    <section>
      <h2>goal</h2>
      $$
      \max\ v(S_n),\\
       v(S_n)=\sum_{x\in S_n}v(x).
      $$
    </section>
  </div>
</section>

<section>
  <h2>Two cases</h2>
  <div class="grid-2 plain-columns">
    <section>
      <h3>Proportional (special case)</h3>
      <p>$\forall x, v(x)=w(x)$.</p>
    </section>
    <section>
      <h3>General</h3>
      <p>Weight and value can vary independently.</p>
    </section>
  </div>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**02:05–03:15 · 01:10**

把前两页翻成符号。输入是序列 I，每个类型有重量 w 和价值 v。S_t 是第 t 次到达处理后的多重集，每份副本单独计重，每轮都要满足容量 1。目标是最大化输入结束时的 v(S_n)，而算法在决策时不知道 n。

在同一个模型下区分两种情形。等比例特例令每个类型的价值等于重量，因此总价值就等于已用容量，最多为 1。一般情形让重量和价值独立变化。接下来定义如何衡量在线算法在这两种情形下的表现。
-->

---

<header class="slide-head">
  <h1>Strict competitive ratio</h1>
</header>

<p class="benchmark-intro"><strong>Offline benchmark.</strong> $\mathrm{Opt}(I)$ knows all arrivals and maximizes $v(S)$ over feasible packings.</p>
<p>The competitive ratio is the infimum of $c\ge1$ for which the corresponding bound holds for every $I$.</p>

<div class="grid-2 plain-columns after-notation">
  <section>
    <h2>Deterministic</h2>
    $$c\,v(\mathrm{Alg}(I))\ge v(\mathrm{Opt}(I))$$
  </section>
  <section>
    <h2>Randomized</h2>
    $$c\,\mathbb E[v(\mathrm{Alg}(I))]\ge v(\mathrm{Opt}(I))$$
    <p>For fixed $I$, average over the random bits.</p>
  </section>
</div>

<div class="grid-2 plain-columns follow-up">
  <section><h2>Algorithm upper bound</h2><p>Show $\mathrm{CR}(\mathrm{Alg})\le c$ for one algorithm.</p></section>
  <section><h2>Problem lower bound</h2><p>Show $\mathrm{CR}^{*}=\inf_{\mathrm{Alg}}\mathrm{CR}(\mathrm{Alg})\ge c$.</p></section>
</div>
<!-- <p class="plain-note">The strict definition allows no additive constant.</p> -->

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**03:15–04:20 · 01:05**

先定义比较对象。离线 Opt 预先知道整条相同的输入，能在全部到达过的类型中选择最高价值的可行组合。回想第二页的宝石加银币。再从 c·ALG≥OPT 读定义：每一份输入都要达到至少 OPT/c，竞争比越接近 1 越好。随机情形先固定输入，再对算法内部随机位取期望。区分给某个算法证明上界，与给所有算法证明问题下界。本文的 strict 指不允许加一个补偿常数。
-->

---

<header class="slide-head">
  <h1>Three parts</h1>
</header>

<ol class="proof-agenda">
  <li><strong>Proportional, deterministic</strong><span>The algorithm Simple</span></li>
  <li><strong>Proportional, randomized</strong><span>RandChoice algorithm</span></li>
  <li><strong>General, deterministic</strong><span>Focus algorithm</span></li>
</ol>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**06:30–07:05 · 00:35**

给听众一张路线图。Simple 建立确定性基准；同一个困难前缀导向随机下界，再看一位随机比特的 RandChoice；最后用 Focus 和一对匹配的证明解决一般确定性情形。口头说明两套下界各自量化到所有对应类别的算法。
-->

---

<div class="section-open chapter-divider">
  <div class="section-no">Proportional knapsack</div>
  <h1>Proportional knapsack</h1>
  <p class="chapter-formula">$v(x)=w(x)$.</p>
  <!-- <p class="lead" v-click="1">Simple sets the deterministic benchmark. RandChoice uses a single random bit.</p> -->
</div>

<!--
**07:05–07:15 · 00:10**

先看等比例情形，每份物品的价值和重量相同。

[click] 先用 Simple 建立确定性基准，再看用一位随机比特的 RandChoice。
-->

---

<div class="section-band">Deterministic Algorithms</div>

<div class="slide-head compact-head">
  <div>
    <p class="eyebrow">Algorithm 1 · Simple</p>
    <h1>Simple switches at weight $1/2$</h1>
  </div>
</div>

<p>$\mathrm{fill}(x)$ contains $\lfloor 1/x\rfloor$ copies of $x$.</p>

<div class="split wide-left proportional-open after-notation">
  <div class="card plain algorithm-card">
    <h2 class="algorithm-title">Pseudocode</h2>
    <pre class="algo-code"><code>K ← ∅
for x ∈ I do
    if x ≤ 1/2 then
        K ← fill(x)
        return K
    else if K = ∅ then
        K ← {x}
    else if K = {x′} and x > x′ then
        K ← {x}
return K
</code></pre>
  </div>

  <div class="algorithm-flow" role="group" aria-label="Simple decision flow">
    <div class="flow-question">Current item $x$ arrives</div>
    <div class="flow-arrow-down" aria-hidden="true">↓</div>
    <div class="flow-question">Is $x\le 1/2$?</div>
    <div class="flow-fork">
      <div class="card teal" v-click>
        <span class="tag">No</span>
        <h3>Keep heavier item</h3>
        <p>Replace current item with heavier item.</p>
      </div>
      <div class="card gold" v-click>
        <span class="tag gold">Yes</span>
        <h3>fill$(x)$</h3>
        <p>Discard the old items and ignore all later arrivals.</p>
      </div>
    </div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**07:15–08:30 · 01:15**

用 x 同时记物品的重量和价值。先说清 fill(x) 的含义：装尽可能多的同类副本，最多是 1/x 向下取整。读到流程图的判断条件，先看重量大于 1/2 时怎么做。

[click] 展开 No 分支。只要到达的物品都大于 1/2，两份无法同存。把当前到达与袋内物品比较，留下较重的一份，再处理下一次到达。

[click] 展开 Yes 分支。第一个 x≤1/2 到来就清空旧状态，装成 fill(x)，然后忽略余下输入。下一页说明这次替换能保证多少价值。
-->

---
layout: default
---

# Upper Bound for $\mathrm{Simple}$

<!-- 1. 顶部：Lemma 2 核心陈述 -->
<div class="border-l-4 border-blue-500 pl-4 py-1 mb-5 bg-blue-500/5 rounded-r">
  <strong>Lemma 2.</strong> The competitive ratio of $\mathrm{Simple}$ is at most $\frac{3}{2}$.
</div>

<!-- 2. 中部：证明的两种情况（复用你模板的左右分栏结构） -->
<div class="branches" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
  
  <!-- Case 1：所有物品 > 1/2 -->
  <section class="branch" v-click>
    <h2>Case 1: All items $x > \frac{1}{2}$</h2>
    <p class="suffix">No two items fit together in the knapsack.</p>
    <p>$\mathrm{Simple}$ maintains the single heaviest item.</p>
    <p class="gain" style="margin-top: auto;">$v(\mathrm{Simple}) = v(\mathrm{Opt})$</p>
  </section>

  <!-- Case 2：存在物品 <= 1/2（在此处引入 Lemma 1） -->
  <section class="branch" v-click>
    <h2>Case 2: $\exists$$x \le \frac{1}{2}$</h2>
    <p class="suffix">Pack $\lfloor 1/x \rfloor$ copies of $x$ and ignore all further items.</p>
        <div style="background: rgba(255,255,255,0.06); border: 1px dashed currentColor; border-radius: 0.5rem; padding: 0.6rem 0.8rem; margin: 0.5rem 0; font-size: 0.85em;">
      <strong>Lemma 1:</strong> For $0 < x \le \frac{1}{n}$,
      $$x \cdot \lfloor 1/x \rfloor = \frac{\lfloor 1/x \rfloor}{1/x} \ge \frac{n}{n+1} \xrightarrow{n=2} \frac{2}{3}$$
    </div><p class="gain">$v(\mathrm{Simple}) = x \cdot \lfloor 1/x \rfloor \ge \frac{2}{3}$</p>
  </section>
</div>

<p class="takeaway" style="text-align: center; margin-top: 1.25rem;" v-click>
  Since $v(\mathrm{Opt}) \le 1$, $\quad \mathrm{CR}(\mathrm{Simple}) = \frac{v(\mathrm{Opt})}{v(\mathrm{Simple})} \le \frac{1}{2/3} = \frac{3}{2}$
</p>

<!-- **08:30–10:10 · 01:40**
第一案无小物品，Opt 也至多能拿一件，Simple 保留的正是最大值。

[click] 第二案，只分析第一个 x≤1/2。此时引入 Lemma 1：重量 w 至多为 1/n 时，尽量多装同类物品至少占容量的 n/(n+1)。这里只陈述。取 n=2、w=x，Simple 至少得到 2/3。等比例使得 Opt 至多为 1。

[click] 两种输入覆盖所有可能性，所以最坏比至多 3/2。下一页证明这是所有确定性算法都躲不开的界。 -->

---

<header class="slide-head example-head">
  <p>Lemma 3</p>
  <h2>No deterministic algorithm can have a competitive ratio of less than 3/2.</h2>
</header>

<div class="prefix" style="display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0.75rem;">
  <div style="display: flex; align-items: center; justify-content: flex-end; gap: 0.75rem;">
    <span class="diagram-label">Common prefix</span>
    <span class="item">$a=\frac13+2\varepsilon$</span>
  </div>
  <span class="arrow" aria-hidden="true" style="text-align: center;"></span>
  <!--这里不使用箭头 -->
  <div style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem;">
    <span class="item">$b=\frac23-\varepsilon$</span>
    <span class="prefix-note">$a+b=1+\varepsilon \gt 1$</span>
  </div>
</div>

<div class="tree lower-bound-tree">
<section class="branch" v-click>
    <h2>Case 1: Pack $b$</h2>
    <p class="suffix">Next arrival: $c=\frac23-2\varepsilon$</p>
    <!-- <p>Cannot keep any copies of $a$.</p> -->
    <!-- <p class="gain">$v(\mathrm{Alg})\le\frac23-\varepsilon$</p> -->
    <div class="packing">
      <span style="width: 3rem; flex-shrink: 0; text-align: right;">$\mathrm{Opt}$</span>
      <div class="vessel" style="flex: 1;">
        <span class="chunk" style="flex: 1 1 0; width: 0;">$a$</span>
        <span class="chunk warm" style="flex: 2 1 0; width: 0;">$c$</span>
      </div>
      <span style="width: 7rem; flex-shrink: 0;">$a+c=1$</span>
    </div>
    <div class="packing">
      <span style="width: 3rem; flex-shrink: 0; text-align: right;">$\mathrm{Alg}$</span>
      <div class="vessel" style="flex: 1;">
        <span class="chunk" style="flex: 2 1 0; width: 0;">$b$</span>
        <span class="chunk" style="flex: 1 1 0; width: 0; background: transparent; border-color: transparent;"></span>
      </div>
      <span style="width: 7rem; flex-shrink: 0;">$b=\frac23-\varepsilon$</span>
    </div>
  </section>

<!-- 分支 2：Skip b（对应实例 I_1，即你贴出的模板部分） -->
  <section class="branch" v-click>
    <h2>Case 2: Skip $b$</h2>
    <p class="suffix">Next arrival: $c=\frac13+\varepsilon$</p>
    <!-- <p>At most two copies of the remaining types fit.</p> -->
    <!-- <p class="gain">$v(\mathrm{Alg})\le\frac23+4\varepsilon$</p> -->
    <div class="packing">
      <span style="width: 3rem; flex-shrink: 0; text-align: right;">$\mathrm{Opt}$</span>
      <div class="vessel" style="flex: 1;">
        <span class="chunk" style="flex: 2 1 0; width: 0;">$b$</span>
        <span class="chunk warm" style="flex: 1 1 0; width: 0;">$c$</span>
      </div>
      <span style="width: 7rem; flex-shrink: 0;">$b+c=1$</span>
    </div>
    <div class="packing">
      <span style="width: 3rem; flex-shrink: 0; text-align: right;">$\mathrm{Alg}$</span>
      <div class="vessel" style="flex: 1;">
        <span class="chunk" style="flex: 1 1 0; width: 0;">$a$</span>
        <span class="chunk" style="flex: 1 1 0; width: 0;">$a$</span>
        <span class="chunk" style="flex: 1 1 0; width: 0; background: transparent; border-color: transparent;"></span>
      </div>
      <span style="width: 7rem; flex-shrink: 0;">$2a=\frac23+4\varepsilon$</span>
    </div>
  </section>
</div>

<p class="takeaway lower-bound-takeaway" style="text-align: center; margin-left: auto; margin-right: auto; width: fit-content;" v-click>$\mathrm{CR}(\mathrm{Alg})\ge\frac{1}{2/3+4\varepsilon}\longrightarrow\frac32\quad(\varepsilon\to0)$</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**10:10–12:20 · 02:10**

先揭示共同前缀。第一种小物品加第二种物品的重量是 1+ε，超过容量。确定性算法面对这两条输入，到第二件时只能作同一个决定。

[click] 取第二件，就要失去第一件。若尾项为 2/3−2ε，在线至多拿一件大物品；离线用第一件和尾项恰好填到 1。

[click] 不取第二件，若尾项为 1/3+ε，在线两种可用小物品都大于 1/3，至多取两件，收益至多 2/3+4ε。离线用第二件和尾项填到 1。

[click] 两条支路里总有一条给出同一渐近下界。令 ε 趋近于 0，和上界合起来得到确切的 3/2。
-->

---

<div class="slide-head">
  <div>
    <h1>Yao’s principle for a lower bound</h1>
  </div>
</div>

<div class="yao-grid">
  <div class="card teal">
    <h2>Choose a distribution $\mathcal I$</h2>
    <p>Keep the actual input secret. Draw $I\leftarrow\mathcal I$, then run a deterministic algorithm on the realized instance.</p>
    <div class="math-card">
      $$
        \mathbb E_{I\sim\mathcal I}[v(\mathrm{Alg}(I))]
      $$
    </div>
    <p class="small">The input distribution is the same for every deterministic algorithm.</p>
  </div>
  <div class="yao-arrow">⇒</div>
  <div class="card gold">
    <h2>Obtain a lower bound</h2>
    <p>If every deterministic algorithm satisfies</p>
    $$
      c\,\mathbb E_I[v(\mathrm{Alg})]
      \le\mathbb E_I[v(\mathrm{Opt})],
    $$
    <p>then every randomized algorithm has competitive ratio at least $c$.</p>
  </div>
</div>

<div class="formula-box yao-note">
  <strong>Two different expectations.</strong> The randomized competitive ratio averages over the algorithm's random bits for each fixed instance. Yao's Principle averages over a distribution of instances to prove a lower bound.
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**12:20–13:10 · 00:50**

只陈述 Yao 原理使用到的版本。选定一份输入分布，若任何确定性算法在该分布上的期望收益都不足离线期望的 1/c，则随机算法的竞争比至少为 c。强调这里把困难分布预先固定，和随机算法定义里对随机位的期望是不同的操作。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Lemma 4</p>
    <h1>The same pair of instances raises the floor to $6/5$</h1>
  </div>
</div>

<p>Choose each input with probability $1/2$. The offline value is $1$ on either input.</p>

<div class="instance-pair">
  <div class="instance-card"><span>$I_1$</span>$(\frac13+2\varepsilon,\ \frac23-\varepsilon,\ \frac13+\varepsilon)$</div>
  <div class="instance-card"><span>$I_2$</span>$(\frac13+2\varepsilon,\ \frac23-\varepsilon,\ \frac23-2\varepsilon)$</div>
</div>

<div class="gain-matrix" v-click>
  <div class="matrix-head">prefix decision</div>
  <div class="matrix-head">gain on $I_1$</div>
  <div class="matrix-head">gain on $I_2$</div>
  <div>pack $\frac23-\varepsilon$</div>
  <div>$\le1$</div>
  <div class="red-cell">$\le\frac23-\varepsilon$</div>
  <div>do not pack $\frac23-\varepsilon$</div>
  <div class="gold-cell">$\le\frac23+4\varepsilon$</div>
  <div>$\le1$</div>
</div>

<div class="result-box proof-emphasis gain-result" v-click>
  <div>
    <span class="eyebrow teal">expected gain</span>
    $$
      \mathbb E[v(\mathrm{Alg})]
      \le\frac12\left(\frac23+4\varepsilon+1\right)
      =\frac56+2\varepsilon.
    $$
  </div>
  <div>
    <span class="eyebrow teal">Yao lower bound</span>
    $$
      CR^*_{\mathrm{prop,rand}}
      \ge\left(\frac56+2\varepsilon\right)^{-1}
      \xrightarrow{\varepsilon\to0}\frac65.
    $$
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**13:10–14:20 · 01:10**

沿用刚才的两条具体输入，各取概率 1/2。Opt 在两条输入上都得到 1。

[click] 读矩阵两行。行对应共同前缀上的同一个决定，总有一列只得到约 2/3，另一列即使做到 1 也足够给出平均上界。

[click] 最坏的行均值至多 5/6+2ε。取倒数并让 ε 趋近于 0，得随机算法下界 6/5。
-->

---

<header class="slide-head example-head">
  <p>Algorithm 2 · RandChoice</p>
  <h1>Weight classes in RandChoice</h1>
</header>

<div class="axis" aria-hidden="true">
  <div class="axis-bands" style="grid-template-columns:8fr 1fr 3fr 3fr 3fr 6fr">
    <span class="band g">G</span>
    <span class="band s">S</span>
    <span class="band g">G</span>
    <span class="band m">M</span>
    <span class="band l">L</span>
    <span class="band g">G</span>
  </div>
  <div class="ticks">
    <span class="tick open" style="left:0%">$0$</span>
    <span class="tick" style="left:calc(100% / 3)">$1/3$</span>
    <span class="tick" style="left:37.5%">$3/8$</span>
    <span class="tick" style="left:50%">$1/2$</span>
    <span class="tick closed-large" style="left:62.5%">$5/8$</span>
    <span class="tick" style="left:75%">$3/4$</span>
    <span class="tick" style="left:100%">$1$</span>
  </div>
</div>

<div class="legend">
  <div><span class="swatch g"></span><strong>Good</strong><p>$G=(0,\frac13]\cup[\frac38,\frac12]\cup[\frac34,1]$</p></div>
  <div><span class="swatch s"></span><strong>Small</strong><p>$S=(\frac13,\frac38)$</p></div>
  <div><span class="swatch m"></span><strong>Medium</strong><p>$M=(\frac12,\frac58)$</p></div>
  <div><span class="swatch l"></span><strong>Large</strong><p>$L=[\frac58,\frac34)$</p></div>
</div>

<section class="good-rule" v-click>
  <div>
    <h2>Stop at the first $g\in G$</h2>
    <p>Replace the current packing with $\mathrm{fill}(g)$.</p>
    <div class="takeaway">$g\lfloor1/g\rfloor\ge\frac34$</div>
  </div>
  <dl>
    <dt>$g\le\frac13$</dt> <dd>Lemma 1 with $n=3$</dd>
    <dt>$\frac38\le g\le\frac12$</dt> <dd>Two copies give $2g\ge\frac34$</dd>
    <dt>$g\ge\frac34$</dt> <dd>One copy gives $g\ge\frac34$</dd>
  </dl>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**14:20–15:30 · 01:10**

沿轴从 0 到 1 依次读 G、S、G、M、L、G。端点 1/3、3/8、1/2、3/4 都属 G，5/8 属 L，0 不是合法重量。强调 G 是三段不相邻的同一类。

[click] 遇到首个 G 就按该类型尽量装满并停止。三段分别用 Lemma 1 的 n=3、两份至少 3/4、或一份至少 3/4。按容量上界立刻得到 4/3。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Algorithm 2 · RandChoice</p>
    <h1>One random bit selects the pairing rule</h1>
  </div>
</div>

<div class="split rand-algorithm">
  <div class="card algorithm-card">
    <h2 class="algorithm-title">Pseudocode</h2>
    <pre class="algo-code"><code>A ← choose A₁ or A₂ uniformly
K ← ∅
for x ∈ I do
    if x ∈ G then return fill(x)
    if paired then update via A
    else if x pairs with held y
        then K ← {x, y}
    else apply A’s priority
return K</code></pre>
    <p class="caption">The pair must fit and be allowed by $A$.</p>
  </div>
  <div class="algorithm-flow" role="group" aria-label="RandChoice strategy flow">
    <div class="flow-question">No $G$ item has arrived</div>
    <div class="flow-fork strategy-fork">
      <div class="card teal strategy-lane" v-click>
        <h3>$A_1$</h3>
        <p><strong>Priority</strong><br>Two copies of min $S$, then max $M$, then min $L$.</p>
        <p><strong>Allowed pair</strong><br>$S+(M\cup L)$</p>
        <p><strong>After pairing</strong><br>Take a smaller $S$ or a larger partner if it fits.</p>
      </div>
      <div class="card gold strategy-lane" v-click>
        <h3>$A_2$</h3>
        <p><strong>Priority</strong><br>Min $L$, then two copies of min $S$, then max $M$.</p>
        <p><strong>Allowed pair</strong><br>$S+L$</p>
        <p><strong>After pairing</strong><br>Keep the pair unless a $G$ item arrives.</p>
      </div>
    </div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**15:30–17:20 · 01:50**

看左侧共享循环。只在开头投一次公平硬币；之后策略确定。当前物品与已经拿着的物品能够配对时，才允许形成混合状态。G 的停止规则永远最优先。

[click] A₁ 优先保留 S，保留 M 时选最大，保留 L 时选最小。能形成 S+M 或 S+L 就组对。组对之后，较小的 S 留出空间，较大的搭档提高收益。

[click] A₂ 优先保留最小 L，若没有 L 才从 S、M 选。只组 S+L，组对后除了 G 都忽略。引导听众认出两者分别防护小件先到与大件先到。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Proof setup</p>
    <h1>When does Opt need a mixed pair?</h1>
  </div>
</div>

<p class="goal">Target $\mathbb E[v]\ge\frac34v(\mathrm{Opt})$.</p>

<div class="case-rail">
  <div class="case-index">1</div>
  <div class="case-content">
    <div class="case-title"><strong>A $G$ item arrives.</strong></div>
    <p>Both strategies get at least $3/4$, while $v(\mathrm{Opt})\le1$.</p>
  </div>
</div>

<div class="case-rail" v-click>
  <div class="case-index">2</div>
  <div class="case-content">
    <div class="case-title"><strong>All items are in $M$.</strong></div>
    <p>Two $M$ items never fit together. Both strategies keep the largest one.</p>
  </div>
</div>

<div class="case-rail teal" v-click>
  <div class="case-index">3</div>
  <div class="case-content">
    <div class="case-title"><strong>No $G$, some $S$ or $L$, and $v(\mathrm{Opt})\le 3/4$.</strong></div>
    <p>Average the guarantees from $A_1$ and $A_2$.
      $\displaystyle \mathbb E[v]\ge\frac12\left(\frac12+\frac58\right)=\frac9{16}\ge\frac34v(\mathrm{Opt}).$</p>
  </div>
</div>

<div class="result-box proof-emphasis" v-click>
  <strong>Remaining case.</strong> Without $G$, a singleton or two $S$ items give at most $3/4$. To exceed $3/4$, Opt must pair $s\in S$ with $b\in M\cup L$.
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**17:20–18:30 · 01:10**

第一种直接情形：只要有 G，刚才已经给出绝对收益至少 3/4。

[click] 全是 M 的时候，两件 M 都超过半容量，两策略留最大的一件就是最优。

[click] 剩余情形至少见过 S 或 L。A₁ 至少有 1/2，A₂ 至少有 5/8，因为两份 S 也有超过 2/3。若 Opt 至多 3/4，平均 9/16 已经够用。

[click] 所以只需处理 Opt 超过 3/4。没有 G 时，一个物品或两份 S 都达不到；可行的 Opt 必须取 S 再配 M 或 L。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Case 1</p>
    <h1>A medium partner $b\in M$</h1>
  </div>
</div>

<div class="case-context">
  <p>Assume no $G$ arrives, the instance is nonempty, and $v(\mathrm{Opt})&gt;3/4$. The latter implies that Opt contains $s\in S$ and $b\in M\cup L$.</p>
</div>

<div class="two-strategies">
  <div class="strategy-result gold">
    <div class="strategy-name">A1</div>
    <p>It pairs one $S$ with an item of size at least $b$.</p>
    $$
      v(A_1)\ge\frac13+b.
    $$
    <p class="caption">Optimal value is at most $\frac38+b$.</p>
  </div>
  <div class="strategy-result teal">
    <div class="strategy-name">A2</div>
    <p>The presence of an $S$ or $L$ item guarantees the $5/8$ baseline.</p>
    $$
      v(A_2)\ge\frac58.
    $$
  </div>
</div>

<div class="proof-chain horizontal" v-click>
  <div class="chain-node">
    <span>relative A1 guarantee</span>
    $$
      \frac{1/3+b}{3/8+b}
      \ge\frac{1/3+1/2}{3/8+1/2}
      =\frac{20}{21}.
    $$
  </div>
  <div class="chain-arrow">⇒</div>
  <div class="chain-node gold-node proof-emphasis">
    <span>expected gain</span>
    $$
      \mathbb E[v]\ge\frac12\left(\frac58+\frac{20}{21}\right)v(\mathrm{Opt})
      =\frac{265}{336}v(\mathrm{Opt})
      &gt;\frac34v(\mathrm{Opt}).
    $$
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**18:30–19:55 · 01:25**

情形一：Opt 的较大成员 b 在 M。所有 S 都能与所有 M 配对。讲清两种先后：若先见 M，A₁ 在组对前会保留至少同样大的 M；若先见 S，M 到来时可直接配。已经组对时，搭档若较小也可替换为 b，因为 S+M 总可行。

[click] A₁ 收益至少 1/3+b，Opt 至多 3/8+b，比例至少 20/21。A₂ 至少 5/8，而 Opt≤1。公平平均得到 265/336 倍 Opt，超过目标 3/4。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Cases 2 and 3</p>
    <h1>A large partner $b\in L$</h1>
  </div>
</div>

<div class="grid-2 case-detail-grid">
  <div class="case-detail">
    <div class="case-order"><strong>$s$ arrives before $b$</strong></div>
    <div class="sequence-row">
      <span class="token gold">$s\in S$</span><span class="arrow">→</span><span class="token">$b\in L$</span>
    </div>
    <div class="behavior-row"><b>A1</b><span>holds $s'\le s$ and can pair with $b$ or retain a larger partner</span></div>
    $$
      v(A_1)\ge\frac13+b\ge\frac{23}{24}.
    $$
    <div class="behavior-row"><b>A2</b><span>retains the baseline threshold</span></div>
    $$
      v(A_2)\ge\frac58.
    $$
    <div class="case-result">$\mathbb E[v]\ge\frac12(\frac58+\frac{23}{24})=\frac{19}{24}>\frac34$.</div>
  </div>

  <div class="case-detail gold-detail" v-click>
    <div class="case-order"><strong>$b$ arrives before $s$</strong></div>
    <div class="sequence-row">
      <span class="token">$b\in L$</span><span class="arrow">→</span><span class="token gold">$s\in S$</span>
    </div>
    <div class="behavior-row"><b>A1</b><span>two $S$ copies or a mixed pair give the small-item baseline</span></div>
    $$
      v(A_1)\ge\frac23.
    $$
    <div class="behavior-row"><b>A2</b><span>pairs with a stored $L$ no larger than $b$, unless a pair was already formed</span></div>
    $$
      v(A_2)\ge\frac13+\frac58=\frac{23}{24}.
    $$
    <div class="case-result">$\mathbb E[v]\ge\frac12(\frac23+\frac{23}{24})=\frac{13}{16}>\frac34$.</div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**19:55–21:40 · 01:45**

情形二：较小的 s 先到。A₁ 能保留一个不重于 s 的小件，所以 b 到来时仍可配，或者已经有更大的搭档。A₁ 至少 23/24，A₂ 至少 5/8；平均 19/24。

[click] 情形三：b 先到。A₂ 优先保留最小 L，到 s 时若尚未组对，手里的 L 至多和 b 一样重，必然能配。A₁ 因为出现 S，保底至少 2/3；平均 13/16。这里的两个平均都是绝对收益，Opt≤1。
-->

---

<header class="slide-head">
  <h1>The worst case of RandChoice is $4/3$</h1>
</header>

<div class="grid-2 plain-columns">
  <section>
    <h2>Theorem 1</h2>
    <p class="takeaway">$\mathrm{CR}(\mathrm{RandChoice})\le \frac43$</p>
    <p>The analysis covers all weight classes and arrival orders.</p>
  </section>
  <section>
    <h2>A matching input for RandChoice</h2>
    <div class="sequence-row"><span class="token gold">$3/4$</span><span class="arrow">→</span><span class="token">$1$</span></div>
    <p>Both strategies stop at $3/4$. The offline optimum takes the second item, giving competitive ratio $4/3$.</p>
  </section>
</div>
<div class="plain-note" v-click>
  <p><strong>Bounds on the optimal randomized ratio</strong></p>
  <p class="takeaway">$\displaystyle \frac65\le \mathrm{CR}^*_{\mathrm{prop,rand}}\le \frac43$</p>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**21:40–22:20 · 00:40**

归纳 Theorem 1：覆盖直接情形与三种配对分案，因此 RandChoice 的最坏比 ≤4/3。给出 (3/4,1)：两个策略都在第一个物品停止，离线取 1，所以该算法正好是 4/3。

[click] 区分算法本身和所有随机算法的最优竞争比。后一问题论文只夹到 [6/5,4/3]。
-->

---

<div class="section-open chapter-divider">
  <div class="section-no">General knapsack · Theorem 2</div>
  <h1>A general upper bound</h1>
  <p class="chapter-formula">$\mathrm{CR}(\mathrm{Focus})\le S_\infty$.</p>
  <p class="lead" v-click="1">Focus keeps one type. The proof compares its gain with the value of a mixed optimal packing.</p>
</div>

<!--
**22:20–22:30 · 00:10**

进入一般情形。Theorem 2 证明 Focus 的竞争比至多是 S∞。

[click] 接下来比较只装一种类型的 Focus 和能混装的离线最优。
-->

---

<div class="section-band">General knapsack</div>

<div class="slide-head compact-head">
  <div>
    <p class="eyebrow">Algorithm 3 · Focus</p>
    <h1>Focus keeps one item type at a time</h1>
  </div>
</div>

<div class="focus-layout">
  <p><strong>Fill.</strong> $\mathrm{fill}(x)$ holds $\lfloor 1/w(x)\rfloor$ copies of $x$.</p>
  <p><strong>Cumulative value.</strong> $v^*(x)=v(x)\left\lfloor 1/w(x)\right\rfloor$.</p>
</div>

<div class="focus-layout after-notation">
  <div class="card algorithm-card focus-code-card">
    <h2 class="algorithm-title">Pseudocode</h2>
    <pre class="algo-code"><code>K ← ∅
for x ∈ I do
    if K = ∅ then
        K ← fill(x)
    else if K = fill(x′) and
            v*(x) &gt; v*(x′) then
        K ← fill(x)
return K</code></pre>
  </div>

  <div class="algorithm-flow" role="group" aria-label="Focus decision flow">
    <div class="flow-question">Current type $x$ arrives</div>
    <div class="flow-arrow-down" aria-hidden="true">↓</div>
    <div class="flow-question">Is $K$ empty or does $x$ have a strictly larger $v^*(x)$?</div>
    <div class="flow-fork">
      <div class="card gold">
        <span class="tag gold">Yes</span>
        <h3>Keep $\mathrm{fill}(x)$</h3>
        <p>Replace the previous type.</p>
      </div>
      <div class="card teal">
        <span class="tag">No</span>
        <h3>Keep $K$</h3>
        <p>Continue to the next arrival.</p>
      </div>
    </div>
  </div>
</div>

<p class="plain-note focus-note">On proportional inputs, Focus does at least as well as Simple and inherits its optimal $3/2$ ratio.</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**22:30–23:25 · 00:55**

转入一般情形，重量和价值可以独立变化。回顾 Simple 用过的 fill(x)：用重量 w(x) 算装得下的份数，再乘单份价值 v(x) 得到累计价值。Focus 始终只装一个类型的尽可能多份。空袋接收第一个类型，之后只在新到达类型的累计价值严格更高时才整体替换。因此最终达到整条输入中最大的累计价值。等比例时，Simple 的最终状态也是单一类型，Focus 的结果至少同样好。
-->

---

<header class="slide-head">
  <h1>The Sylvester sequence and a common limit</h1>
</header>

<div class="grid-2 plain-columns">
  <section>
    <h2>Sylvester sequence</h2>
    $$a_1=2,\qquad a_k=1+\prod_{j=1}^{k-1}a_j\quad(k\ge2).$$
    <p class="number-sequence">$(a_k)=(2,\;3,\;7,\;43,\;\ldots)$ <a class="citation" href="https://oeis.org/A000058">OEIS A000058</a></p>
    <div class="sylvester-lemma" v-click>
      <h3>Lemma 5</h3>
      <p>For every integer $k\ge1$,</p>
      $$
        \begin{aligned}
        \text{(i)}\quad &a_{k+1}=a_k(a_k-1)+1,\\
        \text{(ii)}\quad &\frac1{a_k-1}=1-\sum_{j=1}^{k-1}\frac1{a_j}.
        \end{aligned}
      $$
    </div>
  </section>
  <section>
    <div v-click>
      <h2>Two finite quantities</h2>
      <p>For every integer $N\ge1$,</p>
      $$S_N=\sum_{k=1}^{N}\frac1{a_k-1},\qquad S_0=0.$$
      $$T_N=S_{N-1}+\frac{a_N}{(a_N-1)^2}.$$
    </div>
    <div class="sylvester-limit" v-click>
      <h3>Common limit</h3>
      <p>As $N\to\infty$, both $S_N$ and $T_N$ converge to</p>
      <p class="takeaway">$\displaystyle S_\infty=\sum_{k=1}^{\infty}\frac1{a_k-1}\approx1.69103$</p>
    </div>
  </section>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**23:25–24:10 · 00:45**

先定义数列，依次读出 2、3、7、43。

[click] 陈述 Lemma 5 的两条关系。第一条给出相邻项递推，第二条把倒数和写成一个简单的式子。

[click] 右边定义部分和 S_N，以及调整最后一项后的 T_N。

[click] 两者只差 1/(a_N−1)²。随 N 增大，差趋于零，共同极限是 S∞≈1.69103。
-->

---

<header class="slide-head">
  <p class="eyebrow">Lemma 6</p>
  <h1>Two comparisons with $1/T_N$</h1>
</header>

<section class="lemma6-statement">
  <p>For integers $N\ge1$ and $1\le k\le N$,</p>
  <div class="lemma6-comparisons">
    <div>
      <span>(i)</span>
      <span>$\displaystyle \frac{(a_N-1)^2}{a_N}\left(1-\frac{S_{N-1}}{T_N}\right)=\frac1{T_N}.$</span>
    </div>
    <div v-click>
      <span>(ii)</span>
      <span>$\displaystyle \frac{a_k(a_k-1)}{a_k+1}\left(1-\frac{S_{k-1}}{T_N}\right)>\frac1{T_N}.$</span>
    </div>
  </div>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**24:10–24:30 · 00:20**

陈述 Lemma 6 的范围，对任意整数 N≥1 和 1≤k≤N，先读 (i) 的等式。

[click] 读 (ii) 的严格不等式。两式都与同一阈值 1/T_N 比较。
-->

---

<header class="proof-head lemma7-head">
  <h1>Lemma 7</h1>
</header>

<div class="lemma7-setup">
  <p><strong>Input.</strong> $I$ lists arrivals. <strong>Packing.</strong> $A$ is a nonempty multiset of copies of types in $I$, with repetition.</p>
  <p><strong>Unit capacity.</strong> Divide weights by the bag capacity. Feasibility requires $w(A)=\sum_{x\in A}w(x)\le1$.</p>
</div>

<div class="grid-3 lemma7-notation" v-click>
  <section><h2>Density</h2><p>$\rho(x)=v(x)/w(x)$</p></section>
  <section><h2>Cumulative weight</h2><p>$w^*(x)=w(x)\left\lfloor 1/w(x)\right\rfloor$</p></section>
  <section><h2>Cumulative value</h2><p>$v^*(x)=v(x)\left\lfloor 1/w(x)\right\rfloor$</p></section>
</div>

<section class="lemma7-statement" v-click>
  <p>For a maximum-density type $x_d$ in $A$, <span class="lemma7-claim">$v(\mathrm{Focus}(I))\ge v(A)\,w^*(x_d)$.</span></p>
</section>

<section class="lemma7-proof">
  <div v-click>
    <h2>Proof</h2>
    <p>Every $x\in A$ has $\rho(x)\le\rho(x_d)$, so</p>
    $$
      v(A)=\sum_{x\in A}v(x)=\sum_{x\in A}\rho(x)w(x)
          \le \rho(x_d)\,w(A)\le \rho(x_d).
    $$
  </div>
  <div v-click>
    <p>Focus maximizes $v^*$ over the types in $I$, including $x_d$.</p>
    $$
      \begin{aligned}
      v(\mathrm{Focus}(I))&\ge v^*(x_d)=v(x_d)\left\lfloor 1/w(x_d)\right\rfloor\\
                         &=\rho(x_d)\,w(x_d)\left\lfloor 1/w(x_d)\right\rfloor
                          =\rho(x_d)\,w^*(x_d)\ge v(A)\,w^*(x_d).
      \end{aligned}
    $$
  </div>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**24:30–25:55 · 01:25**

先区分 I 和 A。I 是按到达顺序给出的输入。A 是从 I 中出现过的类型里选出的任意非空可行多重集，每个类型即使只到达一次也可以取多份。把全部重量除以原容量后，A 的总重量至多为 1。这里的结论适用于任意这样的 A。

[click] 密度是单位重量价值。单独尽量多装 x 时，w*(x) 是这些副本的总重量，v*(x) 是总价值。

[click] 取 A 中密度最高的类型 x_d。引理说 Focus 至少能得到 A 的价值乘以 x_d 能填满的容量比例。

[click] 将 A 中每份物品的价值写成密度乘重量。逐项用最大密度 ρ(x_d) 作上界，得 v(A)≤ρ(x_d)·w(A)。再由 w(A)≤1 得 v(A)≤ρ(x_d)。

[click] x_d 属于 A，所以这个类型必然在 I 中出现过。Focus 最终保存累计价值最高的类型，因此收益至少是 v*(x_d)。先把 v*(x_d) 写成单份价值乘份数，再根据密度定义将 v(x_d) 换成 ρ(x_d)·w(x_d)。重量乘份数就是累计重量 w*(x_d)，最后用上一行的 ρ(x_d)≥v(A) 得到下界。
-->

---

<header class="slide-head">
  <p class="eyebrow">Theorem 2</p>
  <h1>Focus is $S_\infty$-competitive</h1>
</header>

<section class="theorem-statement">
  <p>Focus achieves a competitive ratio of at most $S_\infty&lt;1.69104$. For every nonempty input $I$,</p>
  <p class="takeaway">$\displaystyle v(\mathrm{Opt}(I))\le S_\infty\,v(\mathrm{Focus}(I)).$</p>
</section>

<ol class="proof-agenda theorem-roadmap" v-click>
  <li><strong>Proof intuition</strong><span>Trace the weight thresholds and add their value contributions.</span></li>
  <li><strong>Formal proof</strong><span>Prove the bound $T_N$ for every $N$, then take the limit.</span></li>
</ol>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**25:55–26:15 · 00:20**

先陈述 Theorem 2。任何非空输入上，离线最优收益至多是 Focus 收益的 S∞ 倍。等价地说，Focus 的竞争比至多 S∞，约为 1.69103。

[click] 先解释这个常数从哪里来，再用有限的 T_N 对任意输入给出正式证明。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Proof intuition</h1>
  <span>Just above a packing threshold</span>
</header>

<div class="grid-2 plain-columns threshold-principle">
  <section>
    <h2>Read Opt in density order</h2>
    <p class="threshold-formula">$\rho(y_1)\ge\rho(y_2)\ge\rho(y_3)\ge\cdots$</p>
    <p>Higher density yields more value per unit of the limited capacity.</p>
  </section>
  <section v-click="1">
    <h2>Bound the value of one copy</h2>
    <p>Focus earns $G$. In an empty bag, $m_k=\lfloor1/w_k\rfloor$ copies of $y_k$ fit, where $w_k=w(y_k)$.</p>
    <p class="threshold-formula">$G\ge m_k v(y_k)\implies$ <span class="threshold-result">$v(y_k)\le G/m_k$</span>.</p>
  </section>
</div>

<section class="threshold-tradeoff" v-click="2">
  <p>Opt can gain more value when $m_k$ is small and there is room for later items.</p>
  <p class="diagram-label">Copies in Focus’s empty bag near the $1/3$ threshold</p>
  <div class="grid-3 threshold-options">
    <section>
      <h3>At or below $1/3$</h3>
      <div class="vessel" role="img" aria-label="Three copies of weight one third fill Focus’s bag">
        <span class="chunk" style="flex:1">$y_k$</span>
        <span class="chunk" style="flex:1">$y_k$</span>
        <span class="chunk" style="flex:1">$y_k$</span>
      </div>
      <p>At least three fit. Each is worth at most $G/3$.</p>
    </section>
    <section class="threshold-choice">
      <h3>Just above $1/3$</h3>
      <div class="vessel" role="img" aria-label="Two copies just above one third fit. A third copy is too heavy">
        <span class="chunk warm" style="flex:35">$y_k$</span>
        <span class="chunk warm" style="flex:35">$y_k$</span>
        <span class="chunk unfilled" style="flex:30"></span>
      </div>
      <p>Two fit and the cap rises to $G/2$. Opt keeps the most room for later items.</p>
    </section>
    <section>
      <h3>Heavier, up to $1/2$</h3>
      <div class="vessel" role="img" aria-label="Two heavier copies fit, leaving even less space">
        <span class="chunk" style="flex:46">$y_k$</span>
        <span class="chunk" style="flex:46">$y_k$</span>
        <span class="chunk unfilled" style="flex:8"></span>
      </div>
      <p>Two still fit and the cap stays at $G/2$. Opt has less room left.</p>
    </section>
  </div>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**26:15–27:00 · 00:45**

按密度从高到低排列 Opt。论文写道：“Ideally, an optimal solution would fill all of its space in the knapsack optimally with the densest possible items.” 容量有限，同样重量的空间，密度越高就越值钱。Lemma 7 也从剩余物品里密度最高的一件入手。

[click] Focus 保留累计价值最高的类型。空包能装 mₖ 份，G 就至少是 mₖ 倍单件价值。所以 mₖ 越小，Opt 中这一件的价值上限越高。

[click] 图里画的是 Focus 的空包。太轻会多装一份，压低单件价值上限。太重，上限不变，却挤掉 Opt 留给后续物品的空间。我们就看刚好挡住下一份的重量。这是同一条临界点逻辑。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Proof intuition</h1>
  <span>First threshold</span>
</header>

<p class="threshold-setup">Lemma 7 gives $G\ge v(\mathrm{Opt}(I))\,w^*(y_1)$ using the densest item $y_1$.</p>

<div class="first-threshold-steps">
  <section v-click="1">
    <h2>1. Compare the fill bounds</h2>
    <p>For $m=\lfloor1/w_1\rfloor$ copies, $w^*(y_1)=mw_1&gt;m/(m+1)=1-1/(m+1)$.</p>
    <table class="copy-count-table" aria-label="Fill lower bounds for one through five copies">
      <thead>
        <tr><th scope="col">Copies $m$</th><th scope="col">$1$</th><th scope="col">$2$</th><th scope="col">$3$</th><th scope="col">$4$</th><th scope="col">$5$</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Fill lower bound</th><td>$1/2$</td><td>$2/3$</td><td>$3/4$</td><td>$4/5$</td><td>$5/6$</td></tr>
      </tbody>
    </table>
    <p><strong>The fill can approach $1/2$ only when $m=1$.</strong> For $m\ge2$, it exceeds $2/3$.</p>
  </section>
  <section v-click="2">
    <h2>2. Choose the first weight</h2>
    <p>With one copy, the fill is $w_1&gt;1/2$ and the first item is worth at most $G$.</p>
    <p>Take <span class="threshold-result">$w_1\to\tfrac12^{+}$</span> to give Opt as much room as possible to add more value.</p>
  </section>
  <section v-click="3">
    <h2>3. Bound the second weight</h2>
    <div class="threshold-remainder">
      <p>For a second item $y_2$, <span class="threshold-result">$w(y_2)\le1-w_1&lt;1/2$</span>.</p>
      <div class="vessel" role="img" aria-label="With the first item just above one half, the remaining space is just below one half">
        <span class="chunk" style="flex:53">$w_1=1/2+\eta$</span>
        <span class="chunk unfilled" style="flex:47"><span>$1/2-\eta$ free</span></span>
      </div>
    </div>
  </section>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**27:00–27:40 · 00:40**

先看第一件。Lemma 7 把装填率和 Focus 的收益连起来。

[click] 向下取整给出 1/w₁<m+1，装填率严格大于 m/(m+1)。看表，至少两份时超过 2/3，只有 m=1 能逼近 1/2。

[click] 要挡住第二份，2w₁>1。首件价值至多是 G。刚超过 1/2 就能保持这个价值上限，又给 Opt 留出尽量多的空间。恰好等于 1/2 时，两份装满。

[click] 剩余容量严格小于 1/2。Opt 如果还有第二件，它的重量也必须小于 1/2。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Proof intuition</h1>
  <span>Next two thresholds</span>
</header>

<p>The space left in Opt sets the minimum copy count in Focus’s empty bag.</p>

<div class="grid-2 plain-columns intuition-cases next-thresholds">
  <section>
    <h2>Second-densest item $y_2$</h2>
    <div class="vessel" role="img" aria-label="A first weight above one half leaves less than one half">
      <span class="chunk" style="flex:1">$&gt;1/2$</span>
      <span class="chunk unfilled" style="flex:1"><span>$&lt;1/2$ free</span></span>
    </div>
    <p>Since $w_2&lt;1/2$, at least two copies fit alone.</p>
    <p>To keep $m_2=2$, the third copy must fail. This requires $3w_2&gt;1$, so take $w_2\to\tfrac13^{+}$.</p>
    <p class="takeaway">$v(y_2)\le G/2$</p>
  </section>
  <section v-click>
    <h2>Third-densest item $y_3$</h2>
    <div class="vessel" role="img" aria-label="Weights above one half and one third leave less than one sixth">
      <span class="chunk" style="flex:3">$&gt;1/2$</span>
      <span class="chunk" style="flex:2">$&gt;1/3$</span>
      <span class="chunk unfilled" style="flex:1">$&lt;1/6$</span>
    </div>
    <p>At least six fit alone since $w_3&lt;1-1/2-1/3=1/6$.</p>
    <p>To keep $m_3=6$, the seventh copy must fail. This requires $7w_3&gt;1$, so take $w_3\to\tfrac17^{+}$.</p>
    <p class="takeaway">$v(y_3)\le G/6$</p>
  </section>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**27:40–28:20 · 00:40**

左图的空间是 Opt 的余量。它不到 1/2，所以 y₂ 单独放进 Focus 的空包，至少装两份。要保留 G/2 这个单件价值上限，就让第三份放不下，即 3w₂>1。在这档里选最轻的重量，刚超过 1/3。

[click] Opt 再扣掉略大于 1/3 的重量，余量不到 1/6。y₃ 单独装至少六份。要保留 G/6 的单件上限，刚好挡住第七份，重量略大于 1/7。在 Opt 的余量里，第二、第三种物品都只能放一份。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Proof intuition</h1>
  <span>The Sylvester sum</span>
</header>

<p>Opt has limiting space $r_k$ left. Focus’s empty bag fits $m_k=\lfloor1/w_k\rfloor$ copies of $y_k$.</p>

<div class="grid-2 plain-columns sylvester-path">
  <section v-click="1">
    <h2>Subtract the next weight threshold</h2>
    <p>The fewest copies fit at the heaviest weight $w_k=r_k$. Spaces $1,1/2,1/6$ give counts $m_k=1,2,6$.</p>
    <p>Keep that count by taking $w_k$ just above $1/(m_k+1)$. Subtract the threshold from $r_k=1/m_k$.</p>
    $$r_{k+1}=\frac1{m_k}-\frac1{m_k+1}=\frac1{m_k(m_k+1)}.$$
    <p>So $r_{k+1}=1/m_{k+1}$ with $m_{k+1}=m_k(m_k+1)$.</p>
  </section>
  <section v-click="2">
    <h2>Match the Sylvester sequence</h2>
    <p>Copy $a_k=m_k+1$ is the first that fails.</p>
    <p>$a_1=m_1+1=2$ and $r_k=1/(a_k-1)$.</p>
    <p class="sylvester-recurrence">$a_{k+1}-1=m_{k+1}=m_k a_k=(a_k-1)a_k$.</p>
    <aside class="sylvester-reference">
      <h3>Lemma 5 <span class="citation">· Slide 21</span></h3>
      <p>$(\mathrm{i})\quad a_{k+1}=a_k(a_k-1)+1$</p>
      <p>$(\mathrm{ii})\quad 1-\sum_{j=1}^{k-1}1/a_j=1/(a_k-1)$</p>
    </aside>
  </section>
</div>

<div class="intuition-result" v-click="3">
  <p>On this path, $2w_k&gt;2/a_k\ge r_k$, so Opt takes one copy worth at most $G/m_k=Gr_k$.</p>
  <p>$\displaystyle \sum_{k=1}^{K}\frac{v(y_k)}{G}\le \sum_{k=1}^{K}r_k \le \sum_{k=1}^{\infty}\frac1{a_k-1}
     =1+\frac12+\frac16+\frac1{42}+\cdots
     =S_\infty.$</p>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**28:20–29:20 · 01:00**

先区分两只背包。rₖ 是放第 k 件前 Opt 的极限余量。mₖ 是把 yₖ 单独放进 Focus 的单位容量空包，最多能装的份数。

[click] 想让 Focus 能装的份数尽可能少，先用 Opt 的余量当作 yₖ 的重量上限。余量是 1、1/2、1/6 时，按这个重量算，空包分别能装 1、2、6 份。只要再轻也挡得住下一份，份数就不变，所以让 wₖ 从上方逼近 1/(mₖ+1)。取极限后，从 rₖ=1/mₖ 扣掉临界重量。通分后分子是 (mₖ+1)−mₖ=1，下一轮的倒数分母就是 mₖ(mₖ+1)。

[click] 把刚好放不下的那一份编号记为 aₖ=mₖ+1。m₁=1，所以 a₁=2。aₖ₊₁−1 就是 mₖ₊₁，代入左边的递推，再用 mₖ=aₖ−1，得到 (aₖ−1)aₖ。两边加 1 就是第 21 页 Lemma 5(i)。首项和递推都相同，每一项都确定，所以这就是 Sylvester 数列。式 (ii) 把余量写成 1 减去此前所有临界重量。

[click] 两份当前类型超过 Opt 的余量，所以只计一份，价值至多 G/mₖ。把有限项相加，再用无限级数得到 S∞。正式证明会把这个界推广到任意输入。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Formal proof</h1>
  <span>From the finite bound to induction</span>
</header>

<div class="grid-2 plain-columns theorem-setup">
  <section>
    <h2>Choose $N$ and the target bound $T_N$</h2>
    <p>Fix any integer $N\ge1$. Under the contradiction assumption, the proof extracts $N$ items from Opt.</p>
    <p>$T_N$ adds a final-step correction to <ProofRef entry="SN" />.</p>
    <p class="finite-target">$T_N=S_{N-1}+\tfrac{a_N}{(a_N-1)^2}=S_N+\tfrac1{(a_N-1)^2}.$</p>
    <p>As $N\to\infty$, the correction vanishes and $T_N\to S_\infty$.</p>
  </section>
  <section v-click="1">
    <h2>Normalize the input</h2>
    <p>Scale values so $v(\mathrm{Opt}(I))=1$. Show $G\ge1/T_N$ to get a ratio at most $T_N$.</p>
    <div class="contradiction-assumption" v-click="2">
      <h3>Assumption for contradiction</h3>
      <p class="assumption-gain">$G=v(\mathrm{Focus}(I))&lt;1/T_N$</p>
      <p>Then $v^*(x)\le G&lt;1/T_N$ for every type $x$ in $I$.</p>
    </div>
  </section>
</div>

<section class="construction-plan" v-click="3">
  <div class="construction-order">
    <h2>Choose the densest remaining item</h2>
    <div class="sequence-row extracted-sequence" aria-label="Extraction order">
      <span class="token">$y_1$</span><span class="arrow">→</span>
      <span class="token">$y_2$</span><span class="arrow">→</span>
      <span>$\cdots$</span><span class="arrow">→</span>
      <span class="token gold">$y_k$</span><span class="arrow">→</span>
      <span>$\cdots$</span><span class="arrow">→</span>
      <span class="token">$y_N$</span>
    </div>
  </div>
  <p>At step $k$, take the densest $y_k$ in $R=\mathrm{Opt}\setminus\{y_1,\ldots,y_{k-1}\}$ and remove one copy from $R$.</p>

  <div class="grid-3 notation-grid construction-invariants">
    <section v-click="4"><h2>Multiplicity</h2><p>Exactly one $y_k$ in Opt.</p></section>
    <section v-click="5"><h2>Weight</h2><p>$\displaystyle\frac1{a_k}&lt;w_k\le\frac1{a_k-1}$</p></section>
    <section v-click="6"><h2>Value</h2><p>$\displaystyle v_k&lt;\frac1{T_N(a_k-1)}$</p></section>
  </div>
</section>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**29:20–30:35 · 01:15**

先任取正整数 N。它是反证中归纳构造要走到的步数。T_N 是这段有限证明要得到的竞争比上界。它在第 21 页定义为 S_{N−1} 加上调整后的第 N 项，也就是 S_N 多加 1/(a_N−1)²。这个修正用于 Lemma 6(i) 的最后一步。对每个 N 都证明这个界后，令 N 趋于无穷，修正趋零，T_N 收敛到 S∞。

[click] 固定非空输入 I。把所有价值除以原离线最优值，比例保持不变。现在 Opt 的价值是 1，要得到竞争比至多 T_N，只需证明 Focus 的收益 G 至少是 1/T_N。

[click] 反设 G 严格小于 1/T_N。Focus 最终取得最大的累计价值，因此每个到达类型的 v*(x) 也严格小于 1/T_N。

[click] 在这个反设下，要从 Opt 依次取出 y₁ 到 y_N。每一步从剩余的多重集 R 中取密度最高的一件，再删去这一份继续。

[click] 第一个条件是 Opt 中恰好只有一份 yₖ。

[click] 第二个条件是重量落在两个分档阈值之间。因此 Focus 单独装 yₖ 时恰好能装 aₖ−1 份。

[click] 第三个条件是单件价值上界。先证明 y₁ 符合三个条件，再证明如果前 k−1 件成立，第 k 件也成立。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Formal proof</h1>
  <span>Base case · $k=1$</span>
</header>

<p>Take a densest item $y_1=(w_1,v_1)$ in Opt. At this step, $a_1=2$, $S_0=0$, and $v(\mathrm{Opt})=1$.</p>

<section class="base-case-check" v-click="1">
  <h2>Force the first weight above $1/2$</h2>
  <p>If $w_1\le1/2$, <ProofRef entry="1" above /> gives $w^*(y_1)\ge2/3$. Apply <ProofRef entry="7" above /> and <ProofRef entry="6ii" align="end" above /> at $k=1$.</p>
  <p class="contradiction">$\displaystyle G\ge v(\mathrm{Opt})\,w^*(y_1)\ge\frac23>\frac1{T_N}$, contradicting $G&lt;1/T_N$.</p>
</section>

<div class="grid-3 notation-grid construction-invariants base-case-properties">
  <section>
    <h2>Weight</h2>
    <div class="base-case-condition">
      <p v-click-hide="2">$\displaystyle \frac1{a_k}&lt;w_k\le\frac1{a_k-1}$</p>
      <div v-click="2">
        <p>Feasibility gives $w_1\le1$.</p>
        <p class="takeaway">$1/2&lt;w_1\le1$</p>
      </div>
    </div>
  </section>
  <section>
    <h2>Multiplicity</h2>
    <div class="base-case-condition">
      <p v-click-hide="3">Exactly one $y_k$ in Opt.</p>
      <p v-click="3">Since $2w_1&gt;1$, Opt contains exactly one copy of $y_1$.</p>
    </div>
  </section>
  <section>
    <h2>Value</h2>
    <div class="base-case-condition">
      <p v-click-hide="4">$\displaystyle v_k&lt;\frac1{T_N(a_k-1)}$</p>
      <div v-click="4">
        <p>Only one copy fits alone, so $v_1=v^*(y_1)\le G$.</p>
        <p class="takeaway">$\displaystyle v_1&lt;\frac1{T_N}$</p>
      </div>
    </div>
  </section>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**30:35–31:20 · 00:45**

先做归纳基例。从 Opt 选密度最高的一件。这里 a₁=2、S₀=0，Opt 的价值已归一化为 1。底下先列出对一般 yₖ 要证明的三个条件。

[click] 若首件重量至多 1/2，Lemma 1 给出至少 2/3 的装填率。对整个 Opt 用 Lemma 7，Focus 的收益至少是 2/3。Lemma 6(ii) 在 k=1 时正好说 2/3>1/T_N，立刻矛盾。

[click] 所以 w₁>1/2。单件必须能装下，故 w₁≤1。把一般重量条件里的 aₖ 换成 a₁=2，得到的正是这个区间。

[click] 两份的重量超过单位容量，Opt 因此恰好只有一份 y₁。

[click] Focus 单独装这种物品也只能装一份，累计价值就是 v₁，至多是 G。按反设，v₁<1/T_N，这就是 a₁=2 时的价值上界。三个条件都成立。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Formal proof</h1>
  <span>Inductive step · $2\le k\le N$</span>
  <span class="induction-gain">Focus’s gain $G=v(\mathrm{Focus}(I))$</span>
</header>

<div class="induction">
  <section class="remainder">
    <p><strong>Remainder</strong> $R=\mathrm{Opt}\setminus\{y_1,\ldots,y_{k-1}\}$</p>
    <div class="remainder-constraints" v-click="1">
      <p class="remainder-citation">Weight hypothesis and <ProofRef entry="5ii" />.</p>
      <p class="remainder-equation">$w(R)\le1-\sum_{j&lt;k}w_j&lt;1-\sum_{j&lt;k}\tfrac1{a_j}=\tfrac1{a_k-1}$.</p>
      <p class="remainder-citation">Sum the value bounds using <ProofRef entry="Sk-1" />.</p>
      <p class="remainder-equation">$v(R)=1-\sum_{j&lt;k}v_j&gt;1-\tfrac{S_{k-1}}{T_N}&gt;0$.</p>
    </div>
    <div class="replication" v-click="2">
      <p class="remainder-citation"><strong>$A=(a_k-1)R$</strong> fits because $(a_k-1)w(R)&lt;1$.</p>
      <p>Apply <ProofRef entry="7" above /> to $A$ with densest item $y_k$.</p>
      <p class="remainder-equation">$G\ge v(A)\,w^*(y_k)=(a_k-1)v(R)\,w^*(y_k)$.</p>
    </div>
  </section>

  <section class="argument">
    <div class="step" v-click="3">
      <div class="induction-step-lead">
        <h2>Weight</h2>
        <p class="contradiction weight-assumption">Assume $w_k\le1/a_k$ for contradiction.</p>
      </div>
      <p><ProofRef entry="1" align="end" /> gives $w^*(y_k)\ge\tfrac{a_k}{a_k+1}$. Use <ProofRef entry="6ii" align="end" />.</p>
      <p class="contradiction">$G\ge\tfrac{a_k(a_k-1)}{a_k+1}\left(1-\tfrac{S_{k-1}}{T_N}\right)&gt;1/T_N$.</p>
      <p>Thus $1/a_k&lt;w_k\le w(R)&lt;1/(a_k-1)$.</p>
    </div>
    <div class="step" v-click="4">
      <div class="induction-step-lead">
        <h2>Multiplicity</h2>
        <p>$a_k\ge2$ gives $2(a_k-1)\ge a_k$.</p>
      </div>
      <p>$2w_k&gt;\tfrac2{a_k}\ge\tfrac1{a_k-1}&gt;w(R)$, so only one $y_k$ fits.</p>
    </div>
    <div class="step" v-click="5">
      <div class="induction-step-lead">
        <h2>Value</h2>
        <p>Focus can fit $a_k-1$ copies of $y_k$.</p>
      </div>
      <p>$v_k\le\tfrac{G}{a_k-1}&lt;\tfrac{1}{T_N(a_k-1)}$.</p>
    </div>
  </section>
</div>

<aside class="induction-reference">
  <p><strong>Induction conditions</strong> · Assume for $1\le j&lt;k$ and prove for $j=k$.</p>
  <div class="grid-3 notation-grid construction-invariants">
    <section><h2>Multiplicity</h2><p>Exactly one $y_j$ in Opt.</p></section>
    <section><h2>Weight</h2><p>$\displaystyle\frac1{a_j}&lt;w_j\le\frac1{a_j-1}$</p></section>
    <section><h2>Value</h2><p>$\displaystyle v_j&lt;\frac1{T_N(a_j-1)}$</p></section>
  </div>
</aside>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**31:20–32:40 · 01:20**

进入归纳步。G 是 Focus 在输入 I 上的收益，反设 G<1/T_N。底下三条对 j<k 是已知条件，对 j=k 是证明目标。把前 k−1 件从 Opt 去掉，得到 R。

[click] 用归纳假设的重量下界，扣掉前 k−1 件后，余量重量严格小于 1−∑_{j<k}1/aⱼ。Lemma 5(ii) 给出最后的等式。价值用归纳假设的第三条，前 k−1 件总价值严格小于 S_{k−1}/T_N，其中 S_{k−1} 就是前 k−1 个 1/(aⱼ−1) 的和。因为 T_N>S_{N−1}≥S_{k−1}，余量价值为正，所以 R 非空。

[click] 由重量界，(aₖ−1)w(R)<1，所以整个 R 可以复制 aₖ−1 份，价值也变成 (aₖ−1)v(R)。对复制后的可行多重集用 Lemma 7，最密物品仍是 yₖ，这就是 G 的下界里这个系数的来源。

[click] 若 wₖ≤1/aₖ，Lemma 1 保证装填率至少 aₖ/(aₖ+1)。代入收益下界再用 Lemma 6(ii)，就超过反设的阈值。故 wₖ>1/aₖ。它在 R 里，上界就是 R 的重量上界。

[click] 由于 aₖ≥2，2(aₖ−1)≥aₖ。两边除以正数 aₖ(aₖ−1)，得到 2/aₖ≥1/(aₖ−1)，所以两份的重量超过 R。先前取出的类型在 Opt 中都只有一份，因此 yₖ 在 Opt 的所有副本都在 R 中，恰好只有一份。

[click] 由重量上界，空背包能装 aₖ−1 份 yₖ。它们的价值至多是 G，代入反设再除以 aₖ−1，就得到单件价值上界。至此第 k 件也满足三个条件。
-->

---

<header class="proof-head">
  <h1>Theorem 2 · Formal proof</h1>
  <span>Contradiction at $k=N$</span>
</header>

<div class="terminal-proof">
  <div class="terminal-left">
    <span class="badge"><ProofRef entry="7" /> with fill <ProofRef entry="fill-N" /> on the replicated remainder</span>
    $$
      v(\mathrm{Focus})\ge
      w^*(y_N)
      (a_N-1)\left(1-\frac{S_{N-1}}{T_N}\right).
    $$
    <div v-click="1">
      <p>Since $w_N\le1/(a_N-1)$, <ProofRef entry="1" /> gives</p>
      $$
        v(\mathrm{Focus})\ge
        \frac{a_N-1}{a_N}(a_N-1)
        \left(1-\frac{S_{N-1}}{T_N}\right).
      $$
    </div>
  </div>
  <div class="terminal-divider" v-click="2">⇒</div>
  <div class="terminal-right proof-emphasis" v-click="2">
    <span class="badge gold"><ProofRef entry="6i" align="end" /></span>
    $$
      v(\mathrm{Focus})\ge\frac1{T_N}.
    $$
    <div class="result-box terminal-result">
      This contradicts the assumption $v(\mathrm{Focus})&lt;T_N^{-1}$.
    </div>
  </div>
</div>

<aside class="induction-reference terminal-conditions">
  <p><strong>Induction conditions at $k=N$</strong></p>
  <div class="grid-3 notation-grid construction-invariants">
    <section><h2>Multiplicity</h2><p>Exactly one $y_N$ in Opt.</p></section>
    <section><h2>Weight</h2><p>$\displaystyle\frac1{a_N}&lt;w_N\le\frac1{a_N-1}$</p></section>
    <section><h2>Value</h2><p>$\displaystyle v_N&lt;\frac1{T_N(a_N-1)}$</p></section>
  </div>
</aside>

<div class="proof-finish">
  <div v-click="3">
    <p>With $v(\mathrm{Opt})=1$, the gain bound gives $CR(\mathrm{Focus})\le T_N$ for every $N$.</p>
    <div v-click="4">
      <p class="finish-gold"><strong>$CR(\mathrm{Focus})\le S_\infty$</strong></p>
      <p class="matching-bound-note">Theorem 3 gives the matching lower bound.</p>
    </div>
  </div>
  <figure class="tn-chart" v-click="4">
    <img src="/assets/tn-convergence.png" alt="The finite upper bounds decrease from 2 at N equals 1 to 1.691043 at N equals 4, approaching the dashed limit S infinity at approximately 1.691030." />
  </figure>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**32:40–33:25 · 00:45**

归纳完成后回到最后一步 k=N。把当时的剩余集合复制 a_N−1 份，再用 Lemma 7 得到左侧第一条收益界。若 N=1，剩余集合就是整个 Opt，同一条界也成立。

[click] 现在已经知道 w_N≤1/(a_N−1)，于是 Lemma 1 取 n=a_N−1，代入填充率。

[click] Lemma 6(i) 恰好把这个表达式变成 1/T_N，和严格偏小的假设矛盾。

[click] 回看归一化的离线收益是 1，复原比较后得到 CR≤T_N。

[click] 看图，N=1、2、3、4 时的上界依次下降，越来越接近虚线 S∞。令 N 趋于无穷就得到最终上界。接下来的 Theorem 3 给出同一个数作为下界，从而证明这个界是紧的。
-->

---

<div class="section-open chapter-divider">
  <div class="section-no">General knapsack · Theorem 3</div>
  <h1>A matching lower bound</h1>
  <p class="lead" v-click="1">For every deterministic online algorithm $\mathrm{Alg}$,</p>
  <p class="chapter-formula" v-click="1">$\mathrm{CR}(\mathrm{Alg})\ge S_\infty$.</p>
  <p class="lead" v-click="2">The adversary starts with a full knapsack and reacts when the first item is removed.</p>
</div>

<!--
**33:25–33:45 · 00:20**

转向与上界匹配的下界。

[click] 目标是对任意确定性算法给出 S∞ 下界，包括会混装的算法。

[click] 对抗者从一个占满容量的物品开始，在它第一次被移除时结束输入。
-->

---

<header class="slide-head">
  <p class="eyebrow">Theorem 3</p>
  <h1>Parameters for the adversarial sequence</h1>
</header>

<p>Fix any $\varepsilon>0$. Choose the parameters in this order.</p>

<ol class="proof-agenda parameter-choices">
  <li><strong>$N$ · Items per group</strong><span><ProofRef entry="SN" align="end" /> $&gt;S_\infty-\varepsilon/2$</span></li>
  <li v-click><strong>$\delta$ · Growth between groups</strong><span>$S_N/(1+\delta)>S_N-\varepsilon/2$</span></li>
  <li v-click><strong>$M$ · Number of groups</strong><span>$(1+\delta)^M>S_\infty-\varepsilon$</span></li>
</ol>

<p class="plain-note" v-click>Finally, choose $\varepsilon'>0$ small enough that $\sum_{i=1}^{N}(1/a_i+\varepsilon')\le1$.</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**33:45–34:30 · 00:45**

给定误差 ε，先让 N 足够大，使 S_N 接近 S∞。

[click] 取足够小的 δ，使相邻两组的价值倍率接近 1。

[click] 取足够大的组数 M，让累积倍率超过目标。

[click] 最后把重量偏移 ε′ 取小一点，确保每组都可整体装入。
-->

---

<div class="slide-head compact-head">
  <div>
    <p class="eyebrow">Theorem 3</p>
    <h1>Start full, then increase the group values</h1>
  </div>
</div>

<div class="adversary-formulas">
  <div class="initial-item">
    <span class="micro">Initial item</span>
    $$x_0=(1,S_N)$$
  </div>
  <div class="subsequence-item" v-click="1">
    <span class="micro">Position $i$ in group $j$</span>
    $$x_{i,j}=\left(\frac1{a_i}+\varepsilon',\frac{(1+\delta)^j}{a_i-1}\right)$$
  </div>
</div>

<div class="adversary-timeline">
  <div class="timeline-start">
    <strong>$x_0$</strong>
    <span>Full bag</span>
  </div>
  <div class="timeline-arrow" v-click="1">→</div>
  <div class="timeline-group j1" v-click="1">
    <span>$j=1$</span>
    <div class="group-slots"><i>1</i><i>2</i><i>3</i><em>…</em><i>N</i></div>
  </div>
  <div class="timeline-arrow" v-click="1">→</div>
  <div class="timeline-group j2" v-click="1">
    <span>$j=2$</span>
    <div class="group-slots"><i>1</i><i>2</i><i>3</i><em>…</em><i>N</i></div>
  </div>
  <div class="timeline-arrow" v-click="1">⋯</div>
  <div class="timeline-group jm" v-click="1">
    <span>$j=M$</span>
    <div class="group-slots"><i>1</i><i>2</i><i>3</i><em>…</em><i>N</i></div>
  </div>
</div>

<div class="grid-3 sequence-facts">
  <div class="card compact teal" v-click="2">
    <span class="tag">Group weight</span>
    $$\sum_{i=1}^N\left(\frac1{a_i}+\varepsilon'\right)\le1.$$
    <p>The whole group fits.</p>
  </div>
  <div class="card compact gold" v-click="2">
    <span class="tag gold">Group value</span>
    $$\sum_{i=1}^N\frac{(1+\delta)^j}{a_i-1}=(1+\delta)^jS_N.$$
    <p>Each group is worth $1+\delta$ times the previous one.</p>
  </div>
  <div class="card compact red" v-click="3">
    <span class="tag red">Single-type value</span>
    $$v^*(x_{i,j})\le(1+\delta)^j.$$
    <p>At most $a_i-1$ copies fit since $w_{i,j}&gt;1/a_i$.</p>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**34:30–35:40 · 01:10**

先给 x₀=(1,S_N)，它占满容量。若算法拒绝，立刻结束，离线价值为正而在线为零。因此只需分析接受的算法。

[click] 按 j 顺序发组。同一位置 i 的重量比 1/a_i 略大，价值为 (1+δ)^j/(a_i−1)。

[click] 权重之和至多为 1，所以能装下一整组，价值为 (1+δ)^j S_N。

[click] 若只拿当时的一个类型，最多装 a_i−1 份，所以累计价值最多为 (1+δ)^j。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 3 · Keep the first item</p>
    <h1>Keep $x_0$ until the end</h1>
  </div>
</div>

<div class="case1-layout">
  <div class="case1-state">
    <span class="badge">algorithm state</span>
    <div class="capacity-vessel">
      <div class="initial-block">$x_0=(1,S_N)$</div>
    </div>
    <p>No later item fits beside $x_0$.</p>
    $$v(\mathrm{Alg})=S_N.$$
  </div>

  <div class="case1-optimum" v-click>
    <span class="badge gold">offline opportunity</span>
    <div class="final-group">
      <span>$x_{1,M}$</span><span>$x_{2,M}$</span><span>$x_{3,M}$</span><em>…</em><span>$x_{N,M}$</span>
    </div>
    <p>Opt takes the entire last group.</p>
    $$v(\mathrm{Opt})\ge(1+\delta)^MS_N.$$
  </div>
</div>

<div class="ratio-derivation proof-emphasis" v-click="2">
  <div>
    <span class="micro">COMPETITIVE RATIO ON THIS INSTANCE</span>
    $$CR(\mathrm{Alg})\ge\frac{v(\mathrm{Opt})}{v(\mathrm{Alg})}\ge(1+\delta)^M.$$
  </div>
  <div class="ratio-gap" v-click="3"><span>By the choice of <ProofRef entry="choice-M" align="end" above /></span><strong>$&gt;S_\infty-\varepsilon$</strong></div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**35:40–36:20 · 00:40**

若 x₀ 从未移除，每一步背包都满，在线最终值固定在 S_N。

[click] 让输入一直走到第 M 组。离线可以拿最后一组的全部物品，一件一个类型。

[click] 将离线价值下界除以在线价值，竞争比至少为 (1+δ)^M。

[click] 由 M 的选取，这已经超过目标 S∞−ε。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 3 · Remove the first item</p>
    <h1>The adversary stops at the exact removal moment</h1>
  </div>
</div>

<div class="removal-sequence">
  <div class="removal-node initial">$x_0$<small>packed</small></div>
  <div class="removal-arrow">→</div>
  <div class="removal-node groups"><span>levels $1,\ldots,j-1$</span><span>level $j$ prefix</span></div>
  <div class="removal-arrow" v-click="1">→</div>
  <div class="removal-node danger" v-click="1">Remove $x_0$<small>Input ends at $x_{i,j}$</small></div>
  <div class="removal-arrow" v-click="1">→</div>
  <div class="removal-node terminal" v-click="1">Copies of $x_{i,j}$</div>
</div>

<div class="grid-2 case2-bounds">
  <div class="card red" v-click="2">
    <span class="badge red">algorithm</span>
    <p>Only copies of the current item $x_{i,j}$ can be added.</p>
    <p class="removed-item-spec">$w(x_{i,j})=\tfrac1{a_i}+\varepsilon',\quad v(x_{i,j})=\tfrac{(1+\delta)^j}{a_i-1}$.</p>
    <p>At most $a_i-1$ copies fit, so $v(\mathrm{Alg})\le(1+\delta)^j$.</p>
  </div>
  <div class="card gold" v-click="3">
    <span class="badge gold">offline optimum</span>
    <p>For $j&gt;1$, Opt can use the preceding group. For $j=1$, it keeps $x_0$.</p>
    $$v(\mathrm{Opt})\ge(1+\delta)^{j-1}S_N.$$
  </div>
</div>

<div class="result-box case2-result proof-emphasis" v-click="4">
  <div>
    <span class="micro">RATIO</span>
    $$CR(\mathrm{Alg})\ge\frac{(1+\delta)^{j-1}S_N}{(1+\delta)^j}
    =\frac{S_N}{1+\delta}.$$
  </div>
  <div class="choice-chain">
    <p>By the choices of <ProofRef entry="choice-delta-N" align="end" above />,</p>
    <strong>$\displaystyle \frac{S_N}{1+\delta}&gt;S_N-\frac{\varepsilon}{2}&gt;S_\infty-\varepsilon.$</strong>
  </div>
</div>

<p class="caption case2-caption" v-click="4">The bound is independent of the removal index $j$.</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**36:20–37:45 · 01:25**

转到第一次移除 x₀ 的时刻。此时输入已走到第 j 组的第 i 个物品。

[click] 对抗者立即结束输入。由于前面所有时候容量都被 x₀ 占满，算法此时只能装当前类型的副本。

[click] 读当前物品的重量和价值。因为重量是 1/a_i+ε′，最多只能装 a_i−1 份。每份的价值是 (1+δ)^j/(a_i−1)，所以在线收益至多是 (1+δ)^j。

[click] 离线可用上一完整组；若 j=1，就用 x₀。两种情况统一为至少 (1+δ)^{j−1} S_N。

[click] 比值里的 j 消去，留下 S_N/(1+δ)。按参数选择超过 S∞−ε，因此更换发生得早或晚都无法摆脱下界。
-->

---

<header class="slide-head">
  <p class="eyebrow">Theorems 2 and 3</p>
  <h1>The optimal deterministic ratio is $S_\infty$</h1>
</header>

<div class="grid-2 plain-columns">
  <section>
    <h2>Theorem 2 · Focus</h2>
    $$\mathrm{CR}(\mathrm{Focus})\le S_\infty$$
    <p>One algorithm attains the upper bound.</p>
  </section>
  <section v-click>
    <h2>Theorem 3 · Every deterministic algorithm</h2>
    $$\mathrm{CR}(\mathrm{Alg})\ge S_\infty$$
    <p>Fix $\mathrm{Alg}$, use the adversarial input, and let $\varepsilon \to 0$.</p>
  </section>
</div>

<p class="takeaway matched-ratio" v-click>$\mathrm{CR}^*_{\mathrm{general,det}}=S_\infty\approx1.69103$</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**37:45–38:30 · 00:45**

回顾 Theorem 2，Focus 给出了 S∞ 上界。

[click] Theorem 3 的两个分支覆盖所有确定性算法。任意正 ε 都可构造一条输入给出至少 S∞−ε 的比，令 ε 趋零即得下界。

[click] 两个界匹配，得到一般确定性最优竞争比恰为 S∞。
-->

---

<div class="section-band">Conclusion</div>

<div class="slide-head compact-head">
  <div>
    <h1>Competitive ratios for the combined model</h1>
  </div>
</div>

<div class="table-wrap summary-table">
  <table>
    <thead><tr><th>Variant</th><th>Deterministic</th><th>Randomized</th></tr></thead>
    <tbody>
      <tr>
        <td><strong>Proportional</strong></td>
        <td>$\frac32$, optimal <span class="citation">(<ProofRef entry="2–3" />)</span></td>
        <td>$\frac65$–$\frac43$ <span class="citation">(<ProofRef entry="4" align="end" /> · Theorem 1)</span></td>
      </tr>
      <tr v-click>
        <td><strong>General</strong></td>
        <td>$S_\infty$, optimal <span class="citation">(Theorems 2–3)</span></td>
        <td>$\frac65$–$S_\infty$ <span class="citation">(inherited bounds)</span></td>
      </tr>
    </tbody>
  </table>
</div>
<p class="plain-note" v-click>For general randomized inputs, the lower bound is inherited from the proportional case and the upper bound from Focus.</p>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**38:30–39:10 · 00:40**

先读等比例一行：确定性最优比是 3/2，随机化在 6/5 和 4/3 之间。

[click] 再读一般情形：确定性最优比是 S∞，随机化在 6/5 和 S∞ 之间。

[click] 一般情形的随机下界来自等比例特例，随机上界可以直接使用确定性算法 Focus。
-->

---

<div class="slide-head">
  <div>
    <h1>Why the same constant appears twice</h1>
  </div>
</div>

<div class="grid-2">
  <div class="card teal">
    <h2>Theorem 2 · Upper bound</h2>
    <p>If Focus earns too little, the densest items of Opt must occupy the Sylvester weight intervals. Each selected item has value below $1/[T_N(a_i-1)]$.</p>
  </div>
  <div class="card gold" v-click>
    <h2>Theorem 3 · Lower bound</h2>
    <p>Each group uses weights just above $1/a_i$. Its values are proportional to $1/(a_i-1)$, so the group and a filled single type differ by a factor close to $S_N$.</p>
  </div>
</div>

<div class="result-box final-bounds proof-emphasis" v-click="2">
  <strong>The two arguments give $\mathrm{CR}^*_{\mathrm{general,det}}=S_\infty$.</strong>
  <p v-click="3">In this paper, the optimal randomized ratio remains open in both input models.</p>
</div>

<div class="reference-foot" v-click="3">
  <span class="micro">Selected references</span>
  <p>[2] Böckenhauer et al., <em>Theory of Computing Systems</em> 69, 2025 · [6] Hächler, ETH Zurich, 2025 · [7] Han, Kawase &amp; Makino, <em>Theoretical Computer Science</em> 562, 2015 · [9] Iwama &amp; Taketomi, ICALP 2002 · [10] Iwama &amp; Zhang, <em>Information Processing Letters</em> 110, 2010</p>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**39:10–39:45 · 00:35**

回顾上界。反设下，从 Opt 里逐级抽出重量落在相邻阈值间的物品。

[click] 回顾下界。对抗者把物品重量放在阈值上方，价值权重同样含有 1/(a_i−1)。

[click] 两个方向得到同一个最优确定性竞争比。

[click] 点明两个随机化区间仍待闭合。
-->

---

<div class="closing">
  <div class="eyebrow">Online Unbounded Knapsack with Removal</div>
  <h1>Thanks for listening</h1>
  <div class="closing-meta" v-click>
    <span>Gehnen · Güven · Stocker</span>
    <span>arXiv:2509.19914v3</span>
  </div>
</div>

<!--
**39:45–40:00 · 00:15**

结束纯讲解。谢谢听众，进入问答。

[click] 显示论文作者与 arXiv 编号，便于听众查阅。若被问到 S∞ 在其他文献中的出现，可提及 Harmonic 装箱算法的分析。
-->
