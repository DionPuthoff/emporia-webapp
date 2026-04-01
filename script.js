const deviceData = [
  { name: 'My Home', sub: 'Whole-home aggregate', value: '7.450', tone: 'blue', icon: 'home' },
  { name: 'Garage Panel', sub: 'Subpanel', value: '4.110', tone: 'blue', icon: 'electrical_services' },
  { name: 'Home Battery', sub: 'Battery discharge', value: '-2.800', tone: 'green', icon: 'battery_charging_full' },
  { name: 'Home Charger', sub: 'EV charging now', value: '6.600', tone: 'blue', icon: 'ev_station', detail: true },
  { name: 'Garage Workbench', sub: 'Smart plug', value: '0.250', tone: 'blue', icon: 'construction' },
  { name: 'Garage Lights', sub: 'Lighting', value: '0.060', tone: 'blue', icon: 'lightbulb' },
  { name: 'Home Office Desk', sub: 'Workspace plug', value: '0.180', tone: 'blue', icon: 'desktop_windows' },
  { name: 'Living Room TV', sub: 'Media', value: '0.000', tone: 'gray', icon: 'tv' },
  { name: 'Bonus Room', sub: 'Idle circuit', value: '0.000', tone: 'gray', icon: 'meeting_room' },
];

const discoverData = [
  {
    icon: '💸',
    title: 'Enroll in a Utility Program',
    copy: 'Participate in demand response energy management programs with your smart devices to earn cash or credits on your bill.',
  },
  {
    icon: '⚡',
    title: 'PowerSmart',
    copy: 'Auto-optimize your EV charging speed based on your home\'s real-time energy use.',
  },
  {
    icon: '🟡',
    title: 'Device Schedules',
    copy: 'Sync devices to your utility\'s time-of-use rates for instant savings, or build a personalized schedule.',
  },
  {
    icon: '☀️',
    title: 'Excess Solar Management',
    copy: 'Set your smart devices to automatically consume your excess solar energy.',
  },
  {
    icon: '🔗',
    title: 'Intelligent Load Sharing',
    copy: 'Ensure that multiple electric vehicles charge efficiently without overloading your home\'s electrical system.',
  },
  {
    icon: '📈',
    title: 'Peak Demand Management',
    copy: 'Set your peak demand goal and prioritize your devices to stay below it.',
  },
];

const addDeviceCategories = [
  { key: 'ev-chargers', title: 'Electric Vehicle Chargers', art: 'charger', open: 'ev-chargers' },
  { key: 'vue-monitors', title: 'Vue Energy Monitors', art: 'monitor' },
  { key: 'smart-plugs', title: 'Smart Plugs', art: 'smartplug' },
  { key: 'thermostats', title: 'Thermostats', art: 'thermostat' },
  { key: 'appliances', title: 'Appliances', art: 'appliance' },
  { key: 'batteries', title: 'Home Batteries', art: 'battery' },
];

const evChargerProducts = [
  { key: 'classic', title: 'Classic EV Charger', visual: 'classic', open: 'classic-ev-detail' },
  { key: 'pro', title: 'Pro EV Charger', visual: 'pro' },
  { key: 'honda', title: 'Honda Home Charge Station 48', visual: 'honda' },
  { key: 'acura', title: 'Acura Home Charge Station 48', visual: 'acura' },
];

const mainTabs = new Set(['home', 'devices', 'usage', 'discover', 'menu']);
const screens = document.querySelectorAll('.phone-screen');
const tabButtons = document.querySelectorAll('[data-tab]');
const deviceList = document.getElementById('deviceList');
const discoverList = document.getElementById('discoverList');
const savingsBars = document.getElementById('savingsBars');
const themeToggle = document.getElementById('themeToggle');
const chargerHeroCard = document.getElementById('chargerHeroCard');
const phoneGrid = document.getElementById('phoneGrid');
const addDeviceList = document.getElementById('addDeviceList');
const evChargerGrid = document.getElementById('evChargerGrid');
const openAddDeviceBtn = document.getElementById('openAddDeviceBtn');
const menuAddDevice = document.getElementById('menuAddDevice');

let lastNonFlowScreen = 'home';

function renderDevices() {
  deviceList.innerHTML = deviceData.map((device) => `
    <button class="device-row ${device.detail ? 'clickable-row' : ''}" ${device.detail ? 'data-open-screen="charger-detail"' : ''}>
      <div class="device-left">
        <div class="device-icon"><span class="material-symbols-rounded">${device.icon}</span></div>
        <div class="device-meta">
          <span class="device-name">${device.name}</span>
          <span class="device-sub">${device.sub}</span>
        </div>
      </div>
      <div class="device-value ${device.tone}">${device.value}</div>
    </button>
  `).join('');
}

function renderDiscover() {
  discoverList.innerHTML = discoverData.map((item) => `
    <div class="discover-card">
      <div class="discover-icon">${item.icon}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.copy}</p>
      </div>
    </div>
  `).join('');
}

function renderSavingsBars() {
  const vals = [10, 42, 48, 19, 0, 14, 35, 8, 40, 0, 22, 31];
  savingsBars.innerHTML = vals.map((value) => `<span style="height:${Math.max(8, value)}px"></span>`).join('');
}

function renderAddDeviceFlow() {
  addDeviceList.innerHTML = addDeviceCategories.map((item) => `
    <button class="device-category" ${item.open ? `data-open-screen="${item.open}"` : ''}>
      <div class="category-art ${item.art}"></div>
      <h3>${item.title}</h3>
      <div class="category-arrow">›</div>
    </button>
  `).join('');

  evChargerGrid.innerHTML = evChargerProducts.map((item) => `
    <button class="product-card" ${item.open ? `data-open-screen="${item.open}"` : ''}>
      <div class="product-visual ${item.visual}"></div>
      <h3>${item.title}</h3>
    </button>
  `).join('');
}

function getLogicalTab(screenName) {
  return mainTabs.has(screenName) ? screenName : (['charger-detail', 'add-device', 'ev-chargers', 'classic-ev-detail'].includes(screenName) ? 'devices' : 'home');
}

function showScreen(screenName) {
  screens.forEach((screen) => {
    screen.classList.toggle('active-screen', screen.dataset.screen === screenName);
  });

  if (mainTabs.has(screenName)) {
    lastNonFlowScreen = screenName;
  }

  const logicalTab = getLogicalTab(screenName);
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === logicalTab);
  });
}

function buildUsageChart() {
  const ctx = document.getElementById('usageChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
      datasets: [{
        data: [2.2, 3.4, 4.0, 3.5, 4.1, 4.2, 4.4, 4.5, 4.6, 4.7, 4.6, 4.5, 4.4, 4.4, 4.8, 6.0, 7.4, 11.9, 14.1, 3.7, 3.1, 3.4, 2.9, 2.2],
        backgroundColor: '#234ea5',
        borderRadius: 3,
        maxBarThickness: 16,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: true } },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#6d7482', font: { size: 10 } },
          border: { display: false },
        },
        y: {
          min: 0,
          max: 18.5,
          ticks: { stepSize: 4.5, color: '#6d7482', font: { size: 10 } },
          grid: { color: 'rgba(35,78,165,0.10)' },
          border: { display: false },
        },
      },
    },
  });
}

function setThemeFromStorage() {
  const stored = localStorage.getItem('emporia-theme');
  if (stored === 'dark') document.body.classList.add('dark');
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('emporia-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

function bindGlobalClicks() {
  document.addEventListener('click', (event) => {
    const openTarget = event.target.closest('[data-open-screen]');
    if (openTarget) {
      showScreen(openTarget.dataset.openScreen);
      return;
    }

    const backTarget = event.target.closest('[data-back]');
    if (backTarget) {
      showScreen(backTarget.dataset.back || lastNonFlowScreen);
    }
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => showScreen(btn.dataset.tab));
});

themeToggle.addEventListener('click', toggleTheme);
chargerHeroCard.addEventListener('click', () => showScreen('charger-detail'));
openAddDeviceBtn.addEventListener('click', () => showScreen('add-device'));
menuAddDevice.addEventListener('click', () => showScreen('add-device'));

renderDevices();
renderDiscover();
renderSavingsBars();
renderAddDeviceFlow();
setThemeFromStorage();
buildUsageChart();
bindGlobalClicks();
showScreen('home');
