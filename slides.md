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
src: ./src/introduction.md
---

---
src: ./src/related.md
---
---
src: ./src/prem.md
---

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
src: ./src/dete.md
---

---
src: ./src/rand.md
---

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
