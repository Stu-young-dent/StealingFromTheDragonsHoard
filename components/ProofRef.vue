<script setup lang="ts">
import { renderToString } from 'katex'
import { useId } from 'vue'

const references = {
  '1': {
    label: 'Lemma 1',
    title: 'Single-type fill',
    statement: 'For any positive integer n, a weight at most 1/n lets one type fill at least n/(n + 1) of the bag.',
    formula: String.raw`0<w\le\frac1n\quad\Longrightarrow\quad w\left\lfloor\frac1w\right\rfloor\ge\frac{n}{n+1}`,
  },
  '2–3': {
    label: 'Lemmas 2–3',
    title: 'Deterministic proportional case',
    statement: 'Simple achieves a ratio of at most 3/2 (Lemma 2). Every deterministic online algorithm has ratio at least 3/2 (Lemma 3).',
    formula: '',
  },
  '4': {
    label: 'Lemma 4',
    title: 'Randomized proportional lower bound',
    statement: 'Every randomized online algorithm has competitive ratio at least 6/5 in the proportional case.',
    formula: '',
  },
  '5ii': {
    label: 'Lemma 5(ii)',
    title: 'Remaining capacity',
    statement: 'For any integer k ≥ 1, subtract the first k − 1 Sylvester weight thresholds from capacity 1.',
    formula: String.raw`1-\sum_{j=1}^{k-1}\frac1{a_j}=\frac1{a_k-1}`,
  },
  '6i': {
    label: 'Lemma 6(i)',
    title: 'Equality at the final step',
    statement: 'For any integer N ≥ 1, the last-step estimate is exactly the target gain.',
    formula: String.raw`\frac{(a_N-1)^2}{a_N}\left(1-\frac{S_{N-1}}{T_N}\right)=\frac1{T_N}`,
  },
  '6ii': {
    label: 'Lemma 6(ii)',
    title: 'Strict comparison at step k',
    statement: 'For any integers N ≥ 1 and 1 ≤ k ≤ N, the following estimate exceeds the target gain.',
    formula: String.raw`\frac{a_k(a_k-1)}{a_k+1}\left(1-\frac{S_{k-1}}{T_N}\right)>\frac1{T_N}`,
  },
  '7': {
    label: 'Lemma 7',
    title: 'Gain from a feasible packing',
    statement: 'For a nonempty feasible multiset A of types from I, let x_d be a densest item in A.',
    formula: String.raw`v(\mathrm{Focus}(I))\ge v(A)\,w^*(x_d)`,
  },
  'Sk-1': {
    label: String.raw`S_{k-1}`,
    mathLabel: true,
    title: 'Partial sum through step k − 1',
    statement: 'Sum the first k − 1 Sylvester remainder terms. The empty sum is S₀ = 0.',
    formula: String.raw`S_{k-1}=\sum_{j=1}^{k-1}\frac{1}{a_j-1}`,
  },
  'SN': {
    label: String.raw`S_N`,
    mathLabel: true,
    title: 'Partial sum through step N',
    statement: 'Sum the first N terms of the series defining S∞.',
    formula: String.raw`S_N=\sum_{j=1}^{N}\frac{1}{a_j-1}`,
  },
  'fill-N': {
    label: String.raw`w^*(y_N)`,
    mathLabel: true,
    title: 'Cumulative weight of the final type',
    statement: 'A unit-capacity bag holds as many copies of y_N as its weight allows.',
    formula: String.raw`w^*(y_N)=w_N\left\lfloor\frac1{w_N}\right\rfloor
      =\frac{\lfloor1/w_N\rfloor}{1/w_N}`,
  },
  'choice-M': {
    label: 'M',
    mathLabel: true,
    title: 'Number of groups',
    statement: 'After choosing δ, take M large enough to reach the target ratio.',
    formula: String.raw`(1+\delta)^M>S_\infty-\varepsilon`,
  },
  'choice-delta-N': {
    label: String.raw`\delta\ \text{and}\ N`,
    mathLabel: true,
    title: 'Parameter conditions',
    statement: 'Choose N first, then choose δ.',
    formula: String.raw`\begin{aligned}
      S_N&>S_\infty-\frac{\varepsilon}{2},\\
      \frac{S_N}{1+\delta}&>S_N-\frac{\varepsilon}{2}.
    \end{aligned}`,
  },
}

const props = defineProps<{ entry: keyof typeof references; align?: 'end'; above?: boolean }>()
const reference = references[props.entry]
const id = useId()
const labelMath = 'mathLabel' in reference && reference.mathLabel ? renderToString(reference.label) : ''
const formula = reference.formula && renderToString(reference.formula, { displayMode: true })
</script>

<template>
  <span class="proof-ref" :class="{ 'proof-ref--end': align === 'end', 'proof-ref--above': above }">
    <span class="proof-ref__label" tabindex="0" :aria-describedby="id">
      <span v-if="labelMath" v-html="labelMath"></span>
      <template v-else>{{ reference.label }}</template>
    </span>
    <span :id="id" class="proof-ref__popup" role="tooltip">
      <strong class="proof-ref__heading">
        <span v-if="labelMath" v-html="labelMath"></span>
        <template v-else>{{ reference.label }}</template>
        · {{ reference.title }}
      </strong>
      <span>{{ reference.statement }}</span>
      <span v-if="formula" class="proof-ref__formula" v-html="formula"></span>
    </span>
  </span>
</template>

<style>
.proof-ref {
  position: relative;
  display: inline-block;
}

.slidev-vclick-hidden .proof-ref {
  visibility: hidden;
}

.proof-ref__label {
  border-bottom: 1px dotted currentColor;
  cursor: help;
  white-space: nowrap;
}

.proof-ref__label:focus-visible {
  outline: 2px solid var(--gold-ink);
  outline-offset: 3px;
}

.proof-ref__popup {
  display: none;
  position: absolute;
  z-index: 20;
  inset: calc(100% + 8px) auto auto 0;
  width: 460px;
  padding: 13px 16px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--gold-ink);
  background: var(--white);
  color: var(--ink);
  box-shadow: 0 6px 18px rgba(23, 32, 51, 0.12);
  font-size: 20px;
  line-height: 1.35;
  font-weight: 400;
  text-align: left;
  white-space: normal;
  pointer-events: none;
}

.proof-ref__heading {
  display: block;
  margin-bottom: 5px;
}

.proof-ref__formula .katex-display {
  margin: 9px 0 0;
}

.proof-ref--end > .proof-ref__popup {
  right: 0;
  left: auto;
}

.proof-ref--above > .proof-ref__popup {
  top: auto;
  bottom: calc(100% + 8px);
}

.proof-ref:hover > .proof-ref__popup,
.proof-ref__label:focus-visible + .proof-ref__popup {
  display: block;
}

@media print {
  .proof-ref__popup {
    display: none !important;
  }
}
</style>
