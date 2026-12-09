import { Principle } from '../types/portfolio';

export const principlesData: Principle[] = [
  {
    index: '01',
    title: 'Degrade, never fabricate',
    body: 'When the model is unreachable, a run is labeled degraded and falls back to named heuristics. A fabricated alert never passes as model output — the banner leads with a cause a person can act on.'
  },
  {
    index: '02',
    title: 'Gate quality, don\u2019t claim it',
    body: 'Lint, format, and the full test suite run on every push across the supported runtime range. Coverage numbers come from CI output, not adjectives.'
  },
  {
    index: '03',
    title: 'Every decision leaves a ledger',
    body: 'Signed webhooks, dedup by delivery id, per-decision delivery logs. A reviewer can always see what ran, why it ran, and what was refused.'
  },
  {
    index: '04',
    title: 'Agents propose, humans merge',
    body: 'Fix pull requests open as drafts with a revert path. Automation earns trust by never being the last step — the merge decision stays human.'
  },
  {
    index: '05',
    title: 'Triage is a pipeline, not a talent',
    body: 'Ten years of manual root-cause work becomes reproducible: parse, isolate, grade, attribute, document. The craft survives the handoff.'
  }
];