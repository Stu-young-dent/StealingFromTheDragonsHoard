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
