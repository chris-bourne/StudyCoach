const fs = require('fs');
const path = require('path');

const TEMPLATE_PATH = path.join(__dirname, '../data/study-templates.json');

function loadTemplates() {
  const raw = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  return JSON.parse(raw).templates;
}

function pickWeeklyPlan() {
  const templates = loadTemplates();
  const picks = templates.slice(0, 2).map((template, index) => ({
    slot: `Day ${index + 1}`,
    ...template
  }));
  return {
    week: 'Week 1 experiment',
    schedule: picks
  };
}

function reportPlan(plan) {
  console.log('Weekly projection:', plan.week);
  plan.schedule.forEach((entry) => {
    console.log(`- ${entry.slot}: ${entry.name} (${entry.duration})`);
  });
}

function main() {
  const plan = pickWeeklyPlan();
  reportPlan(plan);
}

main();
