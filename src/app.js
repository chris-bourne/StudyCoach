const ledgerEntries = [
  {
    title: 'Web2 habit mapping',
    detail: 'Captured micro-routines, energy, and rewards',
    tags: ['habit', 'web2']
  },
  {
    title: 'Wallet experiment',
    detail: 'Minted 5 credits for uninterrupted deep work',
    tags: ['web3', 'wallet']
  },
  {
    title: 'Prompt gardening',
    detail: 'Seeded new AI study prompts for language practice',
    tags: ['ai', 'practice']
  }
];

const signalAlerts = [
  'Missed a scheduled review; nudged to reschedule tomorrow.',
  'Maintained a 3-day streak on tooling experiments.',
  'Received a gratitude ping for finishing puzzle number 12.'
];

const walletState = {
  balance: 12,
  history: [
    { action: 'Minted', amount: 5 },
    { action: 'Redeemed', amount: 3 },
    { action: 'Minted', amount: 10 }
  ]
};

function renderLedger() {
  const container = document.querySelector('.ledger-list');
  ledgerEntries.forEach((entry) => {
    const item = document.createElement('li');
    item.innerHTML = `<strong>${entry.title}</strong><br /><span>${entry.detail}</span>`;
    container.appendChild(item);
  });
}

function renderSignals() {
  const container = document.querySelector('.signal-list');
  signalAlerts.forEach((signal) => {
    const item = document.createElement('li');
    item.textContent = signal;
    container.appendChild(item);
  });
}

function updateWalletDisplay() {
  const amount = document.querySelector('.wallet__amount');
  amount.textContent = walletState.balance;
}

function coachConsole() {
  const notice = document.querySelector('.coach__notice');
  const nextGoal = 'Keep the streak alive by logging one cognizant break tomorrow.';
  notice.textContent = `Coach reminder: ${nextGoal}`;
}

function wireWalletButton() {
  const button = document.querySelector('#wallet-reward');
  button.addEventListener('click', () => {
    walletState.balance -= 2;
    const notice = document.querySelector('.coach__notice');
    notice.textContent = 'Reward redeemed. Reflect on why the goal mattered.';
    updateWalletDisplay();
  });
}

function init() {
  renderLedger();
  renderSignals();
  updateWalletDisplay();
  coachConsole();
  wireWalletButton();
}

document.addEventListener('DOMContentLoaded', init);
