const fs = require('fs');
const path = require('path');
const { buildSession } = require('../src/generator');

const outPath = path.join(__dirname, '..', 'docs', 'latest-session.md');
const session = buildSession({ emphasis: 'sketch' });

const content = `# Session Sketch\n\n- mode: ${session.mode}\n- emphasis: ${session.emphasis}\n- stage: ${session.stage}\n- mood: ${session.mood}\n- theme: ${session.theme.name} (${session.theme.category})\n\n## Prompts\n${session.prompts.map((p) => `- ${p}`).join('\n')}\n`;

fs.writeFileSync(outPath, content);
console.log('Session sketch saved at', outPath);
