---

<div class="section-band">
  <!-- <p>Section 2.2 · Proportional Knapsack</p> -->
  <h1>Randomized Algorithms</h1>
</div>

<div class="grid-2" style="margin-top: 2rem;">
  <div class="card teal">
    <h3>Lower Bound · Lemma 4</h3>
    <p class="takeaway">$\mathrm{CR}^*_{\mathrm{prop,rand}} \ge \frac{6}{5}$</p>
    <p class="small">Via Yao’s principle, reusing the same two instances from Lemma 3.</p>
  </div>
  <div class="card gold">
    <h3>Upper Bound · Theorem 1</h3>
    <p class="takeaway">$\mathrm{CR}(\mathrm{RandChoice}) \le \frac{4}{3}$</p>
    <p class="small">Achieved with just <strong>one random bit</strong> (two complementary strategies).</p>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**12:00–12:20 · 00:20**

刚才我们看到，在成比例设定下，确定性算法的竞争比被牢牢卡死在了 3/2。那自然会问：如果允许算法使用随机性，能不能打破 3/2 这个壁垒？

答案是可以的。接下来这部分我们分两步：先用姚氏原理给出随机算法的下界 6/5，再介绍一个只需要“抛一次硬币”的随机算法 RandChoice，把竞争比做到 4/3。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Randomized Lower Bound · Tool</p>
    <h1>Yao’s principle</h1>
  </div>
</div>

<div class="yao-grid">
  <div class="card teal">
    <h2>1. Fix an input distribution $\mathcal I$</h2>
    <p>If <strong>every deterministic</strong> algorithm $\mathrm{Alg}$ satisfies</p>
    <div class="math-card">
      $$
      c\,\mathbb E_{\mathcal I}[v(\mathrm{Alg})] \le \mathbb E_{\mathcal I}[v(\mathrm{Opt})],
      $$
    </div>
    <p class="small">where $I \sim \mathcal I$ is drawn from the same distribution for all $\mathrm{Alg}$.</p>
  </div>

  <div class="yao-arrow" v-click>⇒</div>

  <div class="card gold" v-click>
    <h2>2. Lower bound for randomization</h2>
    <p>Then <strong>no randomized</strong> algorithm can achieve a competitive ratio below $c$:</p>
    <div class="math-card">
      $$
      \mathrm{CR}^*_{\mathrm{rand}} \ge c.
      $$
    </div>
    <p class="small">Turns a randomized lower bound into analyzing deterministic algorithms.</p>
  </div>
</div>

<div class="formula-box yao-note" v-click>
  <strong>Two different expectations:</strong><br>
  • <strong>Randomized CR:</strong> fixed input $I$, average over <em>algorithm’s random bits</em>.<br>
  • <strong>Yao’s Principle:</strong> fixed deterministic $\mathrm{Alg}$, average over <em>input distribution $\mathcal
    I$</em>.
</div>

<footer class="page-note">
  <SlideCurrentNo /> /
  <SlidesTotal />
</footer>
<!--
**12:20–13:10 · 00:50**

这里只陈述证明下界用到的 Yao 原理。

左边是条件：我们先固定一个输入分布 I，如果任何确定性算法在这个分布上的期望收益，都达不到离线最优期望的 1/c；

[click] 右边直接给出结论：那么所有随机算法的竞争比都至少是 c。它把“分析随机算法”转化成了更容易的“分析确定性算法”。

[click] 最后提醒区分两种期望：定义随机算法竞争比时，是固定输入、对算法的随机比特求期望；而 Yao 原理是固定确定性算法、对输入分布求期望。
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
  <div class="instance-card"><span>$I_1$</span>$(1/3+2\varepsilon,\ 2/3-\varepsilon,\ 1/3+\varepsilon)$</div>
  <div class="instance-card"><span>$I_2$</span>$(1/3+2\varepsilon,\ 2/3-\varepsilon,\ 2/3-2\varepsilon)$</div>
</div>

<div class="gain-matrix" v-click>
  <div class="matrix-head">prefix decision</div>
  <div class="matrix-head">gain on $I_1$</div>
  <div class="matrix-head">gain on $I_2$</div>
  <div>pack $2/3-\varepsilon$</div>
  <div>$\le1$</div>
  <div class="red-cell">$\le2/3-\varepsilon$</div>
  <div>do not pack $2/3-\varepsilon$</div>
  <div class="gold-cell">$\le2/3+4\varepsilon$</div>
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

<div class="section-band">RandChoice Algorithm</div>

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
  <div><span class="swatch g"></span><strong>Good</strong><p>$G=(0,1/3]\cup[3/8,1/2]\cup[3/4,1]$</p></div>
  <div><span class="swatch s"></span><strong>Small</strong><p>$S=(1/3,  3/8)$</p></div>
  <div><span class="swatch m"></span><strong>Medium</strong><p>$M=(1/2,5/8)$</p></div>
  <div><span class="swatch l"></span><strong>Large</strong><p>$L=[5/8,3/4)$</p></div>
</div>

<section class="good-rule" v-click>
  <div>
    <h2>Stop at the first $g\in G$</h2>
    <p>Replace the current packing with $\mathrm{fill}(g)$.</p>
    <div class="takeaway">$g\lfloor1/g\rfloor\ge3/4$</div>
  </div>
  <dl>
    <dt>$g\le1/3$</dt> <dd>Lemma 1 with $n=3$</dd>
    <dt>$3/8\le g\le1/2$</dt> <dd>Two copies give $2g\ge3/4$</dd>
    <dt>$g\ge3/4$</dt> <dd>One copy gives $g\ge3/4$</dd>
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
    <h1>Randomly select a strategy</h1>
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
  <div class="algorithm-flow" role="group" aria-label="RandChoice shared loop">
    <div class="flow-question">$ \mathrm{RandChoice}  $ Algorithm</div>
    <div class="card" v-click>
      <h3>1. Flip once at the start</h3>
      <p>Commit uniformly to $A_1$ or $A_2$ before seeing any item.</p>
    </div>
    <div class="card" v-click>
      <h3>2. Stop immediately on $G$</h3>
      <p>Pack $\mathrm{fill}(x)$ and ignore all remaining items.</p>
    </div>
    <div class="card" v-click>
      <h3>3. Two states without $G$</h3>
      <p><strong>Single-item:</strong> try to form an allowed pair; otherwise keep the highest-priority item.<br>
      <strong>Paired:</strong> update (or freeze) according to $A$.</p>
    </div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**15:30–16:15 · 00:45**

先看 RandChoice 的整体框架。只在最开头投一次公平硬币，决定全程跑 A₁ 还是 A₂。

[click] 之后每来一个物品，按固定顺序判断：[click] 只要遇到 G 就立刻装满并停机；[click] 否则在“单品状态”和“配对状态”之间流转——单品时优先尝试组对，组不成再按优先级留一个；组对后按对应策略决定是否继续微调。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Algorithm 2 · RandChoice · Strategy $A_1$</p>
    <h1>$A_1$: Favor $S$ &amp; $M$, keep refining</h1>
  </div>
</div>

<div class="algorithm-flow" role="group" aria-label="Strategy A1 flow">
  <div class="flow-question">No $G$ item has arrived (incoming $x \in S \cup M \cup L$)</div>
  <div class="flow-fork strategy-fork">
    <div class="card teal strategy-lane">
      <h3>1. Single-type ($K = \mathrm{fill}(x')$)</h3>
      <ul>
<li><strong>Pair first:</strong> if one of $x, x'$ is in $S$, the other in $M \cup L$, and $x + x' \le 1$, pack one copy of each ($K \leftarrow \{x, x'\}$).</li>
        <li><strong>Else replace by priority:</strong><br>
          $2 \times \min S \;>\; \max M \;>\; \min L$<br>
          <span class="small">(within same class: keep smaller $S$/$L$ or larger $M$)</span>
        </li>
      </ul>
    </div>
    <div class="card teal strategy-lane" v-click>
      <h3>2. Paired ($K = \{s, b\}$)</h3>
      <ul>
        <li>If $x &lt; s$: replace $s \leftarrow x$ <span class="small">(free space)</span>.</li>
        <li>Else if $x &gt; b$ and $x + s \le 1$: replace $b \leftarrow x$ <span class="small">(raise value)</span>.</li>
        <li>Else ignore $x$.</li>
      </ul>
    </div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**16:15–16:50 · 00:35**

先看策略 A₁，把它看成只有“单品”和“配对”两个状态的极简状态机。

左边是单品状态：第一步先看能不能凑成 S+M 或 S+L，能装下就直接组对；配不成，再按“两个最小 S > 最大 M > 最小 L”的优先级决定换不换（同类里 S 和 L 留小的，M 留大的）。

[click] 右边是配对状态：一旦配成一对，还能继续微调——来更小的 S 就换掉小件腾空间，来更大的搭档且装得下就换掉大件提价值。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Algorithm 2 · RandChoice · Strategy $A_2$</p>
    <h1>$A_2$: Favor $L$, freeze once paired</h1>
  </div>
</div>

<div class="algorithm-flow" role="group" aria-label="Strategy A2 flow">
  <div class="flow-question">No $G$ item has arrived (incoming $x \in S \cup M \cup L$)</div>
  <div class="flow-fork strategy-fork">
    <div class="card gold strategy-lane">
      <h3>1. Single-type ($K = \mathrm{fill}(x')$)</h3>
      <ul>
<li><strong>Pair first:</strong> if one of $x, x'$ is in $S$, the other in $L$ <em>(no $M$)</em>, and $x + x' \le 1$, pack one copy of each ($K \leftarrow \{x, x'\}$).</li>
        <li><strong>Else replace by priority:</strong><br>
          $\min L \;>\; 2 \times \min S \;>\; \max M$<br>
          <span class="small">(within same class: keep smaller $L$/$S$ or larger $M$)</span>
        </li>
      </ul>
    </div>
    <div class="card gold strategy-lane" v-click>
      <h3>2. Paired ($K = \{s, b\}$)</h3>
      <ul>
        <li><strong>Freeze:</strong> ignore all further $x \notin G$.</li>
      </ul>
    </div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**16:50–17:20 · 00:30**

再看对称的策略 A₂，专门防大件 L 先到。

左边是单品状态：第一步只认 S+L 的配对（不和 M 配）；配不成，按“最小 L > 两个最小 S > 最大 M”的优先级替换。

[click] 右边是配对状态：一旦配成一对，就直接躺平，除了 G 之外什么都不换。
-->
---


<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Proof setup</p>
    <h1>RandChoice is $4/3$-competitive</h1>
  </div>
</div>

<p class="goal"><strong>Theorem 1.</strong> $\mathbb E[v(\mathrm{RandChoice})] \ge \frac34 v(\mathrm{Opt})$ for every instance $I$.</p>

<div class="case-rail" v-click="1">
  <div class="case-index">1</div>
  <div class="case-content">
    <div class="case-text">
      <div class="case-title"><strong>A $G$ item arrives.</strong></div>
      <p>Both strategies get at least $3/4$, while $v(\mathrm{Opt})\le1$.</p>
    </div>
    <div class="packing-group" v-click="2">
      <div class="packing">
        <span class="pack-label">$\mathrm{Opt}$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk" style="flex: 4 1 0; width: 0;">$\mathrm{Opt}$</span>
        </div>
        <span class="pack-val">$\le 1$</span>
      </div>
      <div class="packing">
        <span class="pack-label">$A_1,A_2$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk warm" style="flex: 3 1 0; width: 0;">$G$</span>
          <span class="chunk" style="flex: 1 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$\ge 3/4$</span>
      </div>
    </div>
  </div>
</div>

<div class="case-rail" v-click="3">
  <div class="case-index">2</div>
  <div class="case-content">
    <div class="case-text">
      <div class="case-title"><strong>All items are in $M$.</strong></div>
      <p>Two $M$ items never fit together. Both strategies keep the largest one (optimal).</p>
    </div>
    <div class="packing-group" v-click="4">
      <div class="packing">
        <span class="pack-label">$\mathrm{Opt}$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk" style="flex: 11 1 0; width: 0;">$\max M$</span>
          <span class="chunk" style="flex: 5.5 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$\le 1$</span>
      </div>
      <div class="packing">
        <span class="pack-label">$A_1,A_2$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk warm" style="flex: 11 1 0; width: 0;">$\max M$</span>
          <span class="chunk" style="flex: 5.5 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$= \mathrm{Opt}$</span>
      </div>
    </div>
  </div>
</div>

<div class="case-rail teal" v-click="5">
  <div class="case-index">3</div>
  <div class="case-content">
    <div class="case-text">
      <div class="case-title"><strong>There is an item from $S\cup L$ (no $G$), with $v(\mathrm{Opt})\le 3/4$.</strong></div>
      <p style="font-size: 1.3rem;">Always $v(A_1)\ge \frac12$ and $v(A_2)\ge \frac58$ (as $2S\gt\frac23\gt\frac58$): <br>
        $ \mathbb E[v]\ge\frac12\left(\frac12+\frac58\right)=\frac9{16}\ge\frac34v(\mathrm{Opt}).$</p>
    </div>
    <div class="packing-group" v-click="6">
      <div class="packing">
        <span class="pack-label">$\mathrm{Opt}$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk" style="flex: 6 1 0; width: 0;"></span>
          <span class="chunk" style="flex: 2 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$\le 3/4$</span>
      </div>
      <div class="packing">
        <span class="pack-label">$A_1$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk warm" style="flex: 4 1 0; width: 0;"></span>
          <span class="chunk" style="flex: 4 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$\ge 1/2$</span>
      </div>
      <div class="packing">
        <span class="pack-label">$A_2$</span>
        <div class="vessel" style="flex: 1;">
          <span class="chunk warm" style="flex: 5 1 0; width: 0;"></span>
          <span class="chunk" style="flex: 3 1 0; width: 0; background: transparent; border-color: transparent;"></span>
        </div>
        <span class="pack-val">$\ge 5/8$</span>
      </div>
    </div>
  </div>
</div>
<div class="result-box proof-emphasis" v-click="7">
  <!-- <p>
    <strong>Remaining case (no $G$, $v(\mathrm{Opt}) \gt 3/4$):</strong>
    $|\mathrm{Opt}|=2$ (since $1$ item $\lt 3/4$ and $3$ items $\gt 1$);
    as $2S \le 3/4$ and $2(M\cup L) \gt 1$,
    <strong>$\mathrm{Opt} = \{s, b\}$ with $s\in S,\; b\in M\cup L$</strong>.
  </p> -->
</div>
<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<style>
.case-rail {
  padding-top: 0.45rem;
  padding-bottom: 0.45rem;
  margin-bottom: 0.45rem;
}
.case-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex: 1;
}
.case-text {
  flex: 1;
  min-width: 0;
}
.case-title {
  margin-bottom: 0.2rem;
}
.case-text p {
  margin: 0;
}
.packing-group {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 0 0 18.5rem;
}
.packing-group .packing {
  margin: 0;
  gap: 0.4rem;
}
.packing-group .pack-label {
  width: 3.5rem;
  flex-shrink: 0;
  text-align: right;
}
.packing-group .pack-val {
  width: 4.5rem;
  flex-shrink: 0;
}
.packing-group {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 0 0 20rem; /* 稍微加宽，给左侧标注腾位置 */
}
.packing-group .pack-label {
  width: 4.5rem;   /* 从 3.5rem 加宽到 4.5rem */
  flex-shrink: 0;
  text-align: right;
  white-space: nowrap;
}
</style>


<!--
**17:20–18:30 · 01:10**

现在我们证明 Theorem 1：RandChoice 的期望收益至少是 3/4 倍 Opt。先排除三种简单情形：

第一种：只要实例里有 G，刚才已经证了两个策略都稳拿至少 3/4，而 Opt ≤ 1。

[click] 第二种：全是 M，两件 M 都超过 1/2 装不下，两策略都留最大的那件，直接最优。

[click] 第三种：没有 G，至少见过 S 或 L，且 Opt ≤ 3/4。此时 A₁ 保底至少 1/2，A₂ 因为见过 S 或 L 保底至少 5/8（两份 S 也有 >2/3 > 5/8），平均 9/16 正好 ≥ 3/4 × 3/4。

[click] 因此只剩唯一难点：没有 G 且 Opt > 3/4。没有 G 时，单个物品或两份 S 都严格小于 3/4，所以 Opt 必然是一个 s∈S 配上一个 b∈M∪L。
-->


---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Remaining case</p>
    <h1>Structure of $\mathrm{Opt}$</h1>
  </div>
</div>

<p class="goal">After Cases 1–3, we have <strong>no $G$ item</strong> and <strong>$v(\mathrm{Opt}) \gt \frac34$</strong>.</p>

<!-- 弱化：4 种排除情况压成一行小标签，点一次全部出现 -->
<div class="elim-strip" v-click="1">
  <div class="elim-chip"><strong>1 item</strong><span>✗ $\lt 3/4$</span></div>
  <div class="elim-chip"><strong>$\ge 3$ items</strong><span>✗ $\gt 1$</span></div>
  <div class="elim-chip"><strong>Two $S$</strong><span>✗ $\le 3/4$</span></div>
  <div class="elim-chip"><strong>Two $M\cup L$</strong><span>✗ $\gt 1$</span></div>
</div>

<!-- 视觉中心：核心结论 + 唯一可行结构图 -->
<div class="result-box proof-emphasis opt-hero" v-click="2">
  <div class="opt-hero-title">
    Only possibility: <strong>$\mathrm{Opt} = \{s, b\}$</strong> with $s \in S$ and $b \in M \cup L$
  </div>
  <div class="packing opt-vis">
    <span style="width: 3rem; flex-shrink: 0; text-align: right;">$\mathrm{Opt}$</span>
    <div class="vessel" style="flex: 1;">
      <span class="chunk" style="flex: 35 1 0; width: 0;">$s \in S$</span>
      <span class="chunk warm" style="flex: 52 1 0; width: 0;">$b \in M \cup L$</span>
      <span class="chunk" style="flex: 5 1 0; width: 0; background: transparent; border-color: transparent;"></span>
    </div>
    <span style="width: 5rem; flex-shrink: 0;">$\gt \frac34$</span>
  </div>
</div>

<!-- 顺势引出后面两页的分支 -->
<div class="case-split" v-click="3">
  <div class="split-card">
    <div class="split-tag">Case 1</div>
    <div class="split-main">$b \in M \;\left(1/2, 5/8\right]$</div>
    <p>Every $S$ fits with every $M$ ($\frac38 + \frac58 = 1$).</p>
  </div>
  <div class="split-card teal">
    <div class="split-tag">Case 2</div>
    <div class="split-main">$b \in L \;\left(5/8, 3/4\right)$</div>
    <p>$b$ is large; $s + b \le 1$ constrains $s$.</p>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<style>
.elim-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.6rem;
  margin-top: 0.6rem;
}
.elim-chip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0.65rem;
  border-radius: 6px;
  border: 1px dashed rgba(148, 163, 184, 0.45);
  font-size: 0.82rem;
  opacity: 0.72;
}
.elim-chip span {
  color: #dc2626;
  font-weight: 600;
}

.opt-hero {
  margin-top: 1.1rem;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.opt-hero-title {
  font-size: 1.15rem;
  text-align: center;
}
.opt-vis {
  max-width: 28rem;
  width: 100%;
  margin: 0 auto;
}

.case-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.split-card {
  padding: 0.85rem 1.1rem;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.split-tag {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.65;
  font-weight: 700;
}
.split-main {
  font-size: 1.05rem;
  font-weight: 600;
}
.split-card p {
  margin: 0;
  font-size: 0.85rem;
  opacity: 0.85;
}
</style>

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Case 1</p>
    <h1>A medium partner $b\in M$</h1>
  </div>
</div>

<div class="case-context">
  <p>Assume no $G$ arrives and $v(\mathrm{Opt})&gt;3/4$, so $\mathrm{Opt}=\{s,b\}$ with $s\in S, b\in M$. Since $\frac38+\frac58=1$, <strong>every $S$ fits with every $M$</strong>.</p>
</div>


<div class="two-strategies">
  <div class="strategy-result gold" v-click>
    <div class="strategy-name">A1</div>
    <p>Prioritizes $S, M$ and upgrades partners <br> $\Rightarrow$ $v(A_1)\ge\frac13+b$, while $v(\mathrm{Opt}) = s+b \le \frac38+b$. </p> 
<!-- Since $\frac{1/3+b}{3/8+b}$ increases in $b\gt\frac12$: -->
    <div style="font-size: 0.82em;">
    $$
    v(A_1) \ge \frac{1/3+b}{3/8+b}\,v(\mathrm{Opt}) \gt \frac{1/3+1/2}{3/8+1/2}\,v(\mathrm{Opt}) = \frac{20}{21}\,v(\mathrm{Opt}).
    $$
    </div>
  </div>
  <div class="strategy-result teal" v-click>
    <div class="strategy-name">A2</div>
    <p>$s\in S$ arrives and priority is $L\gt S\gt M$ $\Rightarrow$ ends with $2S$ ($\gt\frac23$), $L$ ($\ge\frac58$), or $S+L$ ($\gt\frac{23}{24}$):</p>
    <div style="font-size: 0.82em;">
    $$
      v(A_2) \ge \min\!\left(\frac23,\,\frac58,\,\frac{23}{24}\right) = \frac58 \ge \frac58\,v(\mathrm{Opt}).
    $$
  </div>
  </div>
</div>

<div class="proof-chain" v-click style="display: flex; justify-content: center; align-items: center; gap: 0.75rem; width: 100%;">
  <div class="chain-arrow">⇒</div>
  <div class="gold-node proof-emphasis" style="text-align: center;">
    <span>expected gain</span>
  $$
    \mathbb E[v]\ge\frac12\left(\frac58+\frac{20}{21}\right)v(\mathrm{Opt})
    =\frac{265}{336}\,v(\mathrm{Opt})
    \gt\frac34\,v(\mathrm{Opt}).
  $$
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**18:30–19:55 · 01:25**

情形一：在 Opt = {s, b} 的前提下，先假设 b 是中物品 M。关键性质是 3/8 + 5/8 = 1，所以任意 S 和任意 M 都一定装得下。

[click] 再看两个策略的证明：
A₁ 优先留 S 和 M，且配对后只会把搭档换大：无论 s 和 b 谁先到，最终都能拿到至少 1/3+b；而 Opt 至多 3/8+b。由于 (1/3+b)/(3/8+b) 随 b 单调递增，代入 b > 1/2 得 A₁ 至少拿到 20/21 倍 Opt。
A₂ 不靠 M 赚钱：因为实例里出现了 s∈S，按 L>S>M 的优先级，A₂ 最终只可能是 2S（>2/3）、1个L（≥5/8）或 S+L（>23/24），所以稳稳保底 5/8（而 Opt≤1）。

[click] 两者取平均，期望收益至少是 265/336 倍 Opt，超过目标 3/4（252/336）。
-->

---

<div class="slide-head">
  <div>
    <p class="eyebrow">Theorem 1 · Cases 2 and 3</p>
    <h1>A large partner $b\in L$ <span style="font-size:0.65em; font-weight:normal;">(with $s+b\le 1$)</span></h1>
  </div>
</div>

<div class="grid-2 case-detail-grid">
  <div class="case-detail">
    <div class="case-order"><strong>Case 2: $s$ arrives before $b$</strong></div>
    <div class="sequence-row">
      <span class="token gold">$s\in S$</span><span class="arrow">→</span><span class="token">$b\in L$</span>
    </div>
    <div class="behavior-row"><b>A1</b><span>keeps min $S$: holds $s'\le s$, so $s'+b\le 1$ $\Rightarrow$ pairs with $b$ (or larger)</span></div>
  $$
  v(A_1)\ge\frac13+b\ge\frac{23}{24}.
  $$

  <div class="behavior-row"><b>A2</b><span>$L&gt;S&gt;M$ with $s,b$ present $\Rightarrow$ ends with $2S$, $L$, or $S+L$</span></div>
  $$
    v(A_2)\ge\frac58.
  $$

  <div class="case-result">$\mathbb E[v]\ge\frac12(\frac58+\frac{23}{24})=\frac{19}{24}&gt;\frac34\ge\frac34v(\mathrm{Opt})$.</div>
  </div>

  <div class="case-detail gold-detail" v-click>
      <div class="case-order"><strong>Case 3: $b$ arrives before $s$</strong></div>
    <div class="sequence-row">
      <span class="token">$b\in L$</span><span class="arrow">→</span><span class="token gold">$s\in S$</span>
    </div>
    <div class="behavior-row"><b>A1</b><span>$s\in S$ arrives $\Rightarrow$ ends with $2S$ ($&gt;\frac23$) or a pair ($&gt;\frac56$)</span></div>

$$
  v(A_1)\ge\frac23.
$$

  <div class="behavior-row"><b>A2</b><span>keeps min $L$: if unpaired, holds $b'\le b$, so $s+b'\le 1$ $\Rightarrow$ pairs</span></div>

$$
  v(A_2)\ge\frac13+\frac58=\frac{23}{24}.
$$

  <div class="case-result">$\mathbb E[v]\ge\frac12(\frac23+\frac{23}{24})=\frac{13}{16}&gt;\frac34\ge\frac34v(\mathrm{Opt})$.</div>
  </div>
</div>

<footer class="page-note"><SlideCurrentNo /> / <SlidesTotal /></footer>

<!--
**19:55–21:40 · 01:45**

情形二和三：b 是大物品 L。此时 S 和 L 不一定装得下，但因为 {s,b} 在 Opt 里，必然满足 s+b≤1。

先看左边 Case 2（s 先到）：A₁ 永远留最小的 S，所以 b 到达时手里有 s'≤s，必然满足 s'+b≤1，能直接和 b 配对（或已有更大搭档），收益至少 1/3+5/8=23/24。A₂ 同样按 L>S>M 保底 5/8，平均 19/24 > 3/4。

[click] 再看右边 Case 3（b 先到）：逻辑完全对称，主角换成 A₂。A₂ 优先留最小的 L，s 到达时若还没配对，手里的 b'≤b，同样满足 s+b'≤1，必然配对成功，拿至少 23/24。而 A₁ 因为见过 s，最差留 2 个 S 也有 2/3（配成对则 >5/6）。平均 13/16 > 3/4。因为 Opt≤1，绝对收益大于 3/4 直接得证。
-->

<!-- 上下界 -->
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


<!-- 把 $A_1$ 和 $A_2$ 当成两个**只有“单品状态”和“配对状态”的极简状态机**，就非常容易看懂了。

在算法最开始，抛一次硬币决定全程执行 $A_1$ 还是 $A_2$。无论选了哪一个，都有两条**通用铁律**：

* **遇到好物品 $G$**：立刻清空背包，尽可能多装这个 $G$，然后**直接结束**（后面来什么都不管）。
* **背包为空时**：来什么就尽可能多装什么（$S$ 装 2 个，$M$ 或 $L$ 装 1 个），进入**单品状态**。



下面只看还没遇到 $G$、且背包不为空时，新来一个物品 $x \in S \cup M \cup L$，两个策略分别怎么操作。

---

### 策略 $A_1$ 的执行流程（主打 $S$ 和 $M$，配对后还能换）

**1. 如果当前是【单品状态】（包里只装着同一种物品 $x'$）：**

* **第一步：先看能不能配对**。如果新来的 $x$ 和包里的 $x'$ 刚好是一个 $S$、一个 $M$ 或 $L$，且加起来 $\le 1$，立刻各装 1 个，进入**配对状态**。
* **第二步：配不成对，就按优先级 $S > M > L$ 决定要不要替换**：
* $S$ 优先级最高，且**越小的 $S$ 越优先**（来了 $S$ 就扔掉原来的 $M/L$ 装 2 个 $S$；如果原来就是 $S$，只有更小的 $S$ 才替换）。
* $M$ 其次，且**越大的 $M$ 越优先**（来了 $M$ 就扔掉原来的 $L$；如果原来就是 $M$，只有更大的 $M$ 才替换）。
* $L$ 最低，且**越小的 $L$ 越优先**（只有原来也是 $L$ 且新来的更小时才替换）。
* 其他情况：直接忽略 $x$。



**2. 如果当前是【配对状态】（包里装着 $\{s, b\}$，其中 $s \in S, b \in M \cup L$）：**

* 如果新来的 $x$ 比包里的 $s$ 更小（$x < s$）：用 $x$ 换掉 $s$（把小件换小，腾空间）。
* 否则，如果新来的 $x$ 比包里的 $b$ 更大（$x > b$）且 $x + s \le 1$：用 $x$ 换掉 $b$（把大件换大，提价值）。
* 其他情况：直接忽略 $x$。



---

### 策略 $A_2$ 的执行流程（主打 $L$，配成一对就躺平）

**1. 如果当前是【单品状态】（包里只装着同一种物品 $x'$）：**

* **第一步：先看能不能配对**。如果新来的 $x$ 和包里的 $x'$ 刚好是一个 $S$、一个 $L$（**注意：不和 $M$ 配对**），且加起来 $\le 1$，立刻各装 1 个，进入**配对状态**。
* **第二步：配不成对，就按优先级 $L > S > M$ 决定要不要替换**：
* $L$ 优先级最高，且**越小的 $L$ 越优先**（来了 $L$ 就扔掉原来的 $S/M$；如果原来就是 $L$，只有更小的 $L$ 才替换）。
* $S$ 其次，且**越小的 $S$ 越优先**（来了 $S$ 就扔掉原来的 $M$ 装 2 个 $S$；如果原来就是 $S$，只有更小的 $S$ 才替换）。
* $M$ 最低，且**越大的 $M$ 越优先**（只有原来也是 $M$ 且新来的更大时才替换）。
* 其他情况：直接忽略 $x$。



**2. 如果当前是【配对状态】（包里装着 $\{s, b\}$，其中 $s \in S, b \in L$）：**

* **彻底躺平**：只要新来的不是 $G$，一律忽略，什么都不换。



---

### 走一遍具体例子，秒懂两者的区别

假设依次来了 5 个物品：$0.55(M) \to 0.70(L) \to 0.35(S) \to 0.64(L) \to 0.34(S)$，看看 $A_1$ 和 $A_2$ 背包里的变化：

| 新来物品 | $A_1$ 的操作与背包状态 | $A_2$ 的操作与背包状态 |
| --- | --- | --- |
| **$0.55 \in M$** | 背包为空，装入 $\to$ $\{0.55\}$ | 背包为空，装入 $\to$ $\{0.55\}$ |
| **$0.70 \in L$** | $M$ 优先级高于 $L$，忽略 $\to$ $\{0.55\}$ | $L$ 优先级高于 $M$，替换 $\to$ $\{0.70\}$ |
| **$0.35 \in S$** | 与 $0.55$ 配对成功（$0.90 \le 1$），进入配对状态 $\to$ $\{0.35, 0.55\}$ | 与 $0.70$ 配对超重（$1.05 > 1$）；$L$ 优先级高于 $S$，忽略 $\to$ $\{0.70\}$ |
| **$0.64 \in L$** | 已配对，但 $0.64 > 0.55$ 且 $0.35+0.64 \le 1$，升级大件 $\to$ $\{0.35, 0.64\}$ | 同为 $L$，但 $0.64 < 0.70$，换更小的 $L$ $\to$ $\{0.64\}$ |
| **$0.34 \in S$** | 已配对，且 $0.34 < 0.35$，换更小的 $S$ $\to$ $\{0.34, 0.64\}$ | 与 $0.64$ 配对成功（$0.98 \le 1$），进入配对状态并躺平 $\to$ $\{0.34, 0.64\}$ |

一句话记住它们的区别：**$A_1$ 是“先紧着 $S$ 和 $M$ 留，凑成一对后继续微调”；$A_2$ 是“先紧着最小的 $L$ 留，只等一个 $S$ 凑成一对就收工”。**
 -->
