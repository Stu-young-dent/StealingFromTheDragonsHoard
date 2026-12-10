<div class="section-band">Preliminaries</div>

<header class="slide-head">
  <h1>Preliminaries</h1>
</header>

<section class="model-input">
  <p><strong>Input.</strong> $I=(x_1,\ldots,x_n)$, where each $x=(w(x),v(x))$ has $0&lt;w(x)\le 1$ and $v(x)>0$.</p>
  <p>After arrival $t$, the multiset $S_t$ holds the old copies we keep and the new copies of $x_t$ we take.</p>
  <div class="grid-2 plain-columns model-criteria">
    <section>
      <h2>Feasibility</h2>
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

<section class="benchmark-intro">
  <p><strong>Offline $\mathrm{Opt}(I)$:</strong> Knows the entire input $I$ upfront and picks a maximum-value feasible packing.</p>
  <p><strong>Competitive ratio ($\mathrm{CR}$):</strong> Infimum of $c \ge 1$ holding for <em>all</em> $I$ .</p>
</section>

<div class="grid-2 plain-columns after-notation">
  <section>
    <h2>Deterministic</h2>
    $$c \cdot v(\mathrm{Alg}(I)) \ge v(\mathrm{Opt}(I))$$
  </section>
  <section>
    <h2>Randomized</h2>
    $$c \cdot \mathbb{E}[v(\mathrm{Alg}(I))] \ge v(\mathrm{Opt}(I))$$
    <p class="sub-note">Expectation over algorithm's random bits (for a fixed $I$).</p>
  </section>
</div>

<hr class="subtle-divider" />

<div class="grid-2 plain-columns follow-up">
  <section>
    <h3>Algorithm upper bound</h3>
    <p>Design one $\mathrm{Alg}$ and prove $\mathrm{CR}(\mathrm{Alg}) \le c$.</p>
  </section>
  <section>
    <h3>Problem lower bound</h3>
    <p>Prove $\mathrm{CR}^* = \inf \mathrm{CR}(\mathrm{Alg}) \ge c$ for <em>all</em> $\mathrm{Alg}$.</p>
  </section>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>
