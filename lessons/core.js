'use strict';

const tracks = [
  ['Reader', 'Librarian'], ['Customer', 'Shop assistant'], ['Passenger', 'Station adviser'],
  ['Guest', 'Host'], ['Borrower', 'Owner'], ['Neighbour', 'Customer'],
  ['Walker', 'Guide'], ['Cook', 'Guest'], ['Host', 'Reader'], ['Caller', 'Agent'],
  ['Shopper', 'Adviser'], ['Outgoing lead', 'Incoming lead'], ['Buyer', 'Supplier'],
  ['Warehouse lead', 'Account manager'], ['Buyer', 'Sales representative'],
  ['Interviewer', 'Inspector'], ['Buyer', 'Technician'], ['Attendee', 'Organiser'],
  ['Reporter', 'Planner', 'Operator'], ['Reporter', 'Volunteer', 'Visitor'],
  ['Newsreader', 'Field reporter', 'Transport correspondent'],
  ['Coordinator', 'Volunteer', 'Observer'], ['Host', 'Engineer', 'Consultant'],
  ['Narrator', 'Mara', 'Archivist'], ['Editor', 'Reporter', 'Reader'],
  ['Host', 'Supplier', 'Carrier'], ['Host', 'Resident', 'Stallholder'],
  ['Facilitator', 'Receptionist', 'Patient representative'],
  ['Host', 'Operations lead', 'Reviewer'], ['Buyer', 'Engineer', 'Translator']
];

const caseFiles = globalThis.coreCases.trim().split(/\n{2,}/).map((block, unit) => {
  const [header, ...documents] = block.split('\n');
  const [title, cn, rawWords] = header.split('|');
  const words = rawWords.split(';').map(pair => {
    const [en, cn] = pair.split('~');
    return {en, cn};
  });
  const roles = tracks[unit];
  return {title, cn, documents, words, roles};
});

function splitSentences(text) {
  return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map(line => line.trim()).filter(Boolean);
}

const dailyFocus = [
  {name: 'Find the essentials', task: 'Find the central need and identify who needs to act. Distinguish a time for an action from a deadline.'},
  {name: 'Follow the sequence', task: 'Order the steps or events. Explain how changing the timing of one step would affect the next.'},
  {name: 'Clarify a constraint', task: 'Identify a condition or limit that could be misunderstood. Restate it as a concise confirmation question.'},
  {name: 'Compare viewpoints', task: 'Explain how two people could reach different conclusions from the information available to them.'},
  {name: 'Make a decision', task: 'Compare two feasible choices. Recommend one, cite a source detail and identify the main trade-off.'},
  {name: 'Report what changed', task: 'Summarise the new position, what prompted the change and what still needs to be checked.'}
];

const expandedCore = caseFiles.flatMap((file, group) => file.documents.map((primary, position) => {
  const phase = Math.floor(group / 5);
  const focus = dailyFocus[position];
  const second = position === 5 ? 4 : position + 1;
  const indices = [position, second];
  if (phase >= 3) indices.push((position + 3) % file.documents.length);
  indices.sort((a, b) => a - b);
  const segments = indices.flatMap(i => splitSentences(file.documents[i]).map((text, n) => ({
    id: i + '-' + n, role: file.roles[i % file.roles.length], voice: i % file.roles.length, text
  })));
  const order = [position, second, ...file.documents.map((_, i) => i).filter(i => i !== position && i !== second)];
  return {
    ...file, id: 'd' + (group * 6 + position + 1), group, position, phase, focus, primary,
    title: file.title + ' · ' + focus.name,
    reading: order.map(i => file.documents[i]),
    segments
  };
}));

const skillShares = {listening: 15, speaking: 15, reading: 15, writing: 10, words: 5};
function distributeCore(minutes) {
  const keys = Object.keys(skillShares);
  const plan = Object.fromEntries(keys.map(key => [key, minutes >= 5 ? 1 : 0]));
  const remaining = minutes - Math.min(minutes, 5);
  const fractions = keys.map((key, i) => {
    const share = remaining * skillShares[key] / 60;
    plan[key] += Math.floor(share);
    return {key, remainder: share % 1, i};
  });
  const missing = minutes - Object.values(plan).reduce((total, value) => total + value, 0);
  fractions.sort((a, b) => b.remainder - a.remainder || a.i - b.i);
  fractions.slice(0, missing).forEach(({key}) => plan[key]++);
  return plan;
}

function assignedCount(minutes, min, max, interval) {
  return Math.min(max, Math.max(min, Math.ceil(minutes / interval)));
}
