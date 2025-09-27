import { anthropic } from '@ai-sdk/anthropic';
import { helixTask } from './helixTask.js';
import { HelixModel } from './types.js';
import { mkdirSync } from 'fs';
import { helixSetLogLevel } from 'helix-agent/utils/logger.js';

helixSetLogLevel('info');

const model: HelixModel = {
  name: 'claude-4-sonnet',
  model_slug: 'claude-sonnet-4-20250514',
  ai: anthropic('claude-sonnet-4-20250514'),
  maxTokens: 16384,
};
mkdirSync('/tmp/backend', { recursive: true });
const result = await helixTask(model, '/tmp/backend', 'Make me a chat app');
console.log(result);
