// 
function toggleMenu() {
  document.querySelector(".sidebar").classList.toggle("open");
}

function showSection(sectionId) {
  document.querySelectorAll(".content-section").forEach(section => {
    section.classList.remove("active");
  });
  
  document.getElementById(sectionId).classList.add("active");
  
  document.querySelectorAll(".sidebar nav ul li").forEach(li => {
    li.classList.remove("active");
  });
  
  event.target.closest("li").classList.add("active");
}

let moistureLevel = 45;
let waterLevel = 75;
let pumpRunning = false;
let autoMode = true;

function updateMoisture() {
  if (!pumpRunning && autoMode) {
    moistureLevel = Math.max(20, moistureLevel - Math.random() * 0.5);
    
    if (moistureLevel < 30 && waterLevel > 10) {
      startPump();
    }
  } else if (pumpRunning) {
    moistureLevel = Math.min(100, moistureLevel + Math.random() * 2);
    waterLevel = Math.max(0, waterLevel - Math.random() * 0.3);
    
    if (moistureLevel > 70) {
      stopPump();
    }
  }
  
  document.getElementById("moisture-value").textContent = Math.round(moistureLevel);
  document.getElementById("moisture-gauge").style.width = moistureLevel + "%";
  document.getElementById("dashboard-moisture").textContent = Math.round(moistureLevel);
  
  const statusEl = document.getElementById("moisture-status");
  if (moistureLevel < 30) {
    statusEl.textContent = "Dry";
    statusEl.style.background = "rgba(244, 67, 54, 0.3)";
  } else if (moistureLevel < 50) {
    statusEl.textContent = "Low";
    statusEl.style.background = "rgba(255, 152, 0, 0.3)";
  } else if (moistureLevel < 80) {
    statusEl.textContent = "Normal";
    statusEl.style.background = "rgba(76, 175, 80, 0.3)";
  } else {
    statusEl.textContent = "Wet";
    statusEl.style.background = "rgba(33, 150, 243, 0.3)";
  }
  
  // Update water level
  document.getElementById("water-value").textContent = Math.round(waterLevel);
  document.getElementById("water-gauge").style.width = waterLevel + "%";
  
  const waterStatusEl = document.getElementById("water-level-status");
  if (waterLevel < 20) {
    waterStatusEl.textContent = "Low";
    waterStatusEl.style.background = "rgba(244, 67, 54, 0.3)";
  } else if (waterLevel < 50) {
    waterStatusEl.textContent = "Medium";
    waterStatusEl.style.background = "rgba(255, 152, 0, 0.3)";
  } else {
    waterStatusEl.textContent = "Good";
    waterStatusEl.style.background = "rgba(76, 175, 80, 0.3)";
  }
  
  document.getElementById("moisture-time").textContent = new Date().toLocaleTimeString();
}

function togglePump() {
  const toggle = document.getElementById("pump-toggle");
  if (toggle.checked) {
    startPump();
  } else {
    stopPump();
  }
}

function startPump() {
  if (waterLevel > 5) {
    pumpRunning = true;
    document.getElementById("pump-status").textContent = "On";
    document.getElementById("pump-status").style.background = "rgba(76, 175, 80, 0.3)";
    document.getElementById("pump-toggle").checked = true;
  } else {
    alert("Water tank is empty! Please refill.");
    document.getElementById("pump-toggle").checked = false;
  }
}

function stopPump() {
  pumpRunning = false;
  document.getElementById("pump-status").textContent = "Off";
  document.getElementById("pump-status").style.background = "rgba(158, 158, 158, 0.3)";
  if (!document.getElementById("pump-toggle").checked) {
    document.getElementById("pump-toggle").checked = false;
  }
}

function waterNow() {
  if (waterLevel > 5) {
    startPump();
    setTimeout(() => {
      if (moistureLevel > 70) {
        stopPump();
      }
    }, 5000);
  } else {
    alert("Water tank is empty! Please refill.");
  }
}

let currentPower = 2.4;
let todayEnergy = 18.5;
let deviceStates = {
  lights: { 'light-1': true, 'light-2': true, 'light-3': false, 'light-4': false },
  appliances: { 'appliance-1': true, 'appliance-2': true, 'appliance-3': false, 'appliance-4': false }
};

const devicePower = {
  'light-1': 0.1, 'light-2': 0.1, 'light-3': 0.1, 'light-4': 0.15,
  'appliance-1': 0.12, 'appliance-2': 0.08, 'appliance-3': 0.06, 'appliance-4': 0.8
};

function updateEnergy() {
  let totalPower = 0;
  
  Object.keys(devicePower).forEach(deviceId => {
    const checkbox = document.getElementById(deviceId);
    if (checkbox && checkbox.checked) {
      totalPower += devicePower[deviceId];
    }
  });
  
  totalPower += 0.5;
  
  currentPower = totalPower;
  todayEnergy = (todayEnergy * 0.99) + (currentPower * 0.01);
  
  document.getElementById("current-power").textContent = currentPower.toFixed(1) + " kW";
  document.getElementById("today-energy").textContent = todayEnergy.toFixed(1) + " kWh";
  document.getElementById("energy-usage").textContent = todayEnergy.toFixed(1) + " kWh";
  
  let activeCount = 0;
  Object.keys(devicePower).forEach(deviceId => {
    const checkbox = document.getElementById(deviceId);
    if (checkbox && checkbox.checked) {
      activeCount++;
    }
  });
  document.getElementById("active-devices").textContent = activeCount;
  
  updateEnergyChart();
}

function updateEnergyChart() {
  const bars = document.querySelectorAll(".chart-bar");
  bars.forEach((bar, index) => {
    const height = 20 + Math.random() * 60;
    setTimeout(() => {
      bar.style.height = height + "%";
    }, index * 50);
  });
}

let currentTemp = 72;
let targetTemp = 72;
let outdoorTemp = 68;
let humidity = 45;
let hvacMode = 'cool';
let hvacRunning = true;
let fanSpeed = 1;

function updateTemperature() {
  if (hvacRunning) {
    if (hvacMode === 'cool' && currentTemp > targetTemp) {
      currentTemp = Math.max(targetTemp, currentTemp - 0.1);
    } else if (hvacMode === 'heat' && currentTemp < targetTemp) {
      currentTemp = Math.min(targetTemp, currentTemp + 0.1);
    } else if (hvacMode === 'auto') {
      if (currentTemp > targetTemp + 1) {
        currentTemp -= 0.1;
      } else if (currentTemp < targetTemp - 1) {
        currentTemp += 0.1;
      }
    }
  } else {
    if (currentTemp < outdoorTemp) {
      currentTemp = Math.min(outdoorTemp, currentTemp + 0.05);
    } else if (currentTemp > outdoorTemp) {
      currentTemp = Math.max(outdoorTemp, currentTemp - 0.05);
    }
  }
  
  currentTemp += (Math.random() - 0.5) * 0.2;
  humidity = 40 + Math.random() * 15;
  outdoorTemp = 65 + Math.random() * 10;
  // UI
  document.getElementById("current-temp").textContent = Math.round(currentTemp);
  document.getElementById("indoor-temp").textContent = Math.round(currentTemp) + "°F";
  document.getElementById("outdoor-temp").textContent = Math.round(outdoorTemp) + "°F";
  document.getElementById("humidity").textContent = Math.round(humidity) + "%";
  document.getElementById("dashboard-temp").textContent = Math.round(currentTemp) + "°F";
  
  const tempStatusEl = document.getElementById("temp-status");
  const diff = Math.abs(currentTemp - targetTemp);
  if (diff < 2) {
    tempStatusEl.textContent = "Comfortable";
    tempStatusEl.style.background = "rgba(76, 175, 80, 0.3)";
  } else if (diff < 5) {
    tempStatusEl.textContent = "Adjusting";
    tempStatusEl.style.background = "rgba(255, 152, 0, 0.3)";
  } else {
    tempStatusEl.textContent = "Needs Attention";
    tempStatusEl.style.background = "rgba(244, 67, 54, 0.3)";
  }
}

function setMode(mode) {
  hvacMode = mode;
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
}

function updateTargetTemp(value) {
  targetTemp = parseInt(value);
  document.getElementById("target-temp").textContent = targetTemp + "°F";
}

function toggleHVAC() {
  const toggle = document.getElementById("hvac-toggle");
  hvacRunning = toggle.checked;
}

function setFanSpeed(speed) {
  fanSpeed = speed;
  const speeds = ['Off', 'Low', 'Med', 'High'];
  document.querySelectorAll(".speed-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
  document.getElementById("fan-speed-display").textContent = speeds[speed];
}

// Trial
function initDashboard() {
  setInterval(() => {
    updateMoisture();
    updateTemperature();
  }, 2000);
  
  setInterval(() => {
    updateEnergy();
  }, 5000);
  
  updateMoisture();
  updateTemperature();
  updateEnergy();
  
  updateEnergyChart();
}

document.addEventListener("DOMContentLoaded", () => {
  initDashboard();
  
  document.getElementById("target-temp").textContent = targetTemp + "°F";
  document.getElementById("temp-slider").value = targetTemp;
  
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      const mode = this.textContent.trim().toLowerCase();
      if (mode.includes("cool")) setMode('cool');
      else if (mode.includes("heat")) setMode('heat');
      else if (mode.includes("auto")) setMode('auto');
    });
  });
  
  document.querySelectorAll(".speed-btn").forEach((btn, index) => {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      setFanSpeed(index);
    });
  });
  
  document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    if (checkbox.id.startsWith('light-') || checkbox.id.startsWith('appliance-')) {
      checkbox.addEventListener("change", updateEnergy);
    }
  });
  
  initDarkMode();
  
  initHomeownerName();
});

// Owner name
function initHomeownerName() {
  const savedName = localStorage.getItem("homeownerName");
  if (savedName) {
    updateHomeownerNameDisplay(savedName);
    const input = document.getElementById("homeowner-name-input");
    if (input) {
      input.value = savedName;
    }
  }
}

function updateHomeownerName() {
  const input = document.getElementById("homeowner-name-input");
  if (input) {
    const newName = input.value.trim();
    if (newName) {
      updateHomeownerNameDisplay(newName);
      localStorage.setItem("homeownerName", newName);
      // Show success feedback
      const btn = input.nextElementSibling;
      if (btn) {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
        }, 1000);
      }
    }
  }
}

function updateHomeownerNameDisplay(name) {
  const sidebarName = document.getElementById("homeowner-name");
  const dashboardName = document.getElementById("dashboard-homeowner-name");
  
  if (sidebarName) {
    sidebarName.textContent = name;
  }
  if (dashboardName) {
    dashboardName.textContent = name;
  }
}

function editHomeownerName() {
  showSection('settings');
  const input = document.getElementById("homeowner-name-input");
  if (input) {
    setTimeout(() => {
      input.focus();
      input.select();
    }, 100);
  }
}

function handleNameKeyPress(event) {
  if (event.key === 'Enter') {
    updateHomeownerName();
  }
}

// Dark Mode started
function toggleDarkMode() {
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  const isDarkMode = darkModeToggle.checked;
  
  if (isDarkMode) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("darkMode", "enabled");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("darkMode", "disabled");
// Auto mode
    const autoThemeToggle = document.getElementById("auto-theme-toggle");
    if (autoThemeToggle) {
      autoThemeToggle.checked = false;
      localStorage.setItem("autoTheme", "disabled");
    }
  }
}

function toggleAutoTheme() {
  const autoThemeToggle = document.getElementById("auto-theme-toggle");
  const isAutoTheme = autoThemeToggle.checked;
  
  if (isAutoTheme) {
    localStorage.setItem("autoTheme", "enabled");
    applySystemTheme();
    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", applySystemTheme);
    }
  } else {
    localStorage.setItem("autoTheme", "disabled");
  //  Dark Mode
    const darkMode = localStorage.getItem("darkMode");
    if (darkMode === "enabled") {
      document.body.classList.add("dark-mode");
      const darkModeToggle = document.getElementById("dark-mode-toggle");
      if (darkModeToggle) darkModeToggle.checked = true;
    } else {
      document.body.classList.remove("dark-mode");
      const darkModeToggle = document.getElementById("dark-mode-toggle");
      if (darkModeToggle) darkModeToggle.checked = false;
    }
  }
}

function applySystemTheme() {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.add("dark-mode");
    const darkModeToggle = document.getElementById("dark-mode-toggle");
    if (darkModeToggle) darkModeToggle.checked = true;
  } else {
    document.body.classList.remove("dark-mode");
    const darkModeToggle = document.getElementById("dark-mode-toggle");
    if (darkModeToggle) darkModeToggle.checked = false;
  }
}

function initDarkMode() {
  const autoTheme = localStorage.getItem("autoTheme");
  const darkMode = localStorage.getItem("darkMode");
  
  // Set toggle states
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  const autoThemeToggle = document.getElementById("auto-theme-toggle");
  
  if (autoTheme === "enabled" && autoThemeToggle) {
    autoThemeToggle.checked = true;
    applySystemTheme();
    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", applySystemTheme);
    }
  } else if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
    if (darkModeToggle) darkModeToggle.checked = true;
  } else {
    document.body.classList.remove("dark-mode");
    if (darkModeToggle) darkModeToggle.checked = false;
  }
  
  if (autoThemeToggle && autoTheme !== "enabled") {
    autoThemeToggle.checked = false;
  }
}
