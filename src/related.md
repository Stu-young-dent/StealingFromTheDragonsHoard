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

<div class="slide-head compact-head">
  <div>
    <div class="eyebrow">Table 1 · Results contained in this paper (left column), as compared to previous results.</div>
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
