const { themes, moods } = require('./data/ideaPool');

const sampleStages = ['research', 'sketch', 'playground', 'wrap-up'];

const promptTemplates = {
  initial: 'Build a quick thing that feels {{themeName}} with a {{mood}} attitude.',
  followup: 'Document the riff with a note about why the pattern matters and where to keep exploring.'
};

function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function buildSession({ mode = 'cli', emphasis = 'experimental' } = {}) {
  const theme = pickRandom(themes);
  const mood = pickRandom(moods);
  const stage = pickRandom(sampleStages);

  return {
    mode,
    emphasis,
    stage,
    theme,
    mood,
    prompts: [
      promptTemplates.initial.replace('{{themeName}}', theme.name).replace('{{mood}}', mood),
      promptTemplates.followup
    ],
    createdAt: new Date().toISOString()
  };
}

module.exports = { buildSession, pickRandom };
