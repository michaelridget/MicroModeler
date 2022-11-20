#!/usr/bin/env node
const { buildSession } = require('./generator');

async function run() {
  console.log('SoloSynth Explorer CLI');
  const session = buildSession({ mode: 'cli' });
  console.log('Session preview:');
  console.log(JSON.stringify(session, null, 2));
}

run().catch((err) => {
  console.error('unexpected error:', err);
  process.exit(1);
});
