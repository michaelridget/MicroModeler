const assert = require('assert');
const { buildSession } = require('../src/generator');

function testSessionStructure() {
  const session = buildSession();
  assert(session.theme && session.theme.name, 'session must have a theme name');
  assert(Array.isArray(session.prompts) && session.prompts.length >= 2, 'session needs prompts');
  assert(typeof session.stage === 'string', 'stage should be a string');
  console.log('Session structure looks healthy.');
}

testSessionStructure();
