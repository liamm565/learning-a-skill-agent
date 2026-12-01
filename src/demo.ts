import { sampleOutcome } from './outcomes.ts';

const outcomes = [
  {
    topic: 'porch rail',
    problem: 'The rail moves when you lean on it.',
    before: 'The rail wobbles.',
    after: 'The rail is fastened.',
  },
];

const hit = sampleOutcome(outcomes, 'porch rail');
console.log(hit ? `${hit.problem}` : 'none');
console.log(hit ? `before: ${hit.before}` : '');
console.log(hit ? `after: ${hit.after}` : '');
console.log(sampleOutcome(outcomes, 'roof') ? 'found' : 'none');
