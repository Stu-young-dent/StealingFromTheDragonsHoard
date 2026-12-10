
<div class="section-band">RandChoice Algorithms</div>



---

<div class="slide-head">
  <div>
    <h1>Yao’s principle</h1>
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