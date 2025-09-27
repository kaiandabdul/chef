import * as braintrust from 'braintrust';
import { HelixResult } from './types.js';

export async function helixScorer(props: braintrust.EvalScorerArgs<string, HelixResult, void>) {
  return [
    {
      name: '1/Deploys',
      score: props.output.success ? 1 / Math.max(1, props.output.numDeploys) : 0,
    },
    { name: 'isSuccess', score: props.output.success ? 1 : 0 },
  ];
}
