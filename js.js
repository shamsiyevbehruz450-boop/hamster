
    // O'yin o'zgaruvchilari
    let coins       = parseInt(localStorage.getItem('hk_coins'))       || 0;
    let tapPower    = parseInt(localStorage.getItem('hk_tapPower'))    || 1;
    let maxEnergy   = parseInt(localStorage.getItem('hk_maxEnergy'))   || 100;
    let currentEnergy = parseFloat(localStorage.getItem('hk_energy')) || maxEnergy;
    let regenPerSec = parseFloat(localStorage.getItem('hk_regen'))     || 1.0;

    const scoreEl     = document.getElementById('score');
    const energyFill  = document.getElementById('energy-fill');
    const hamster     = document.getElementById('hamster');
    const modal       = document.getElementById('modal');
    const closeBtn    = document.querySelector('.close');

    function saveGame() {
      localStorage.setItem('hk_coins',     coins);
      localStorage.setItem('hk_tapPower',  tapPower);
      localStorage.setItem('hk_maxEnergy', maxEnergy);
      localStorage.setItem('hk_energy',    currentEnergy);
      localStorage.setItem('hk_regen',     regenPerSec);
    }

    function updateDisplay() {
      scoreEl.textContent = Math.floor(coins).toLocaleString('uz-UZ');
      energyFill.style.width = Math.min(100, (currentEnergy / maxEnergy) * 100) + '%';

      // Do'kon qiymatlari
      document.getElementById('powerVal').textContent     = tapPower;
      document.getElementById('powerPriceVal').textContent = getPowerPrice();
      document.getElementById('maxEnergyVal').textContent  = maxEnergy;
      document.getElementById('maxPriceVal').textContent   = getMaxPrice();
      document.getElementById('regenVal').textContent      = regenPerSec.toFixed(1);
      document.getElementById('regenPriceVal').textContent = getRegenPrice();

      document.getElementById('buyPower').disabled = coins < getPowerPrice();
      document.getElementById('buyMax').disabled   = coins < getMaxPrice();
      document.getElementById('buyRegen').disabled = coins < getRegenPrice();

      saveGame();
    }

    function getPowerPrice()   { return Math.floor(15  * Math.pow(1.38, tapPower-1)); }
    function getMaxPrice()     { return Math.floor(60  * Math.pow(1.45, (maxEnergy/100)-1)); }
    function getRegenPrice()   { return Math.floor(250 * Math.pow(1.55, regenPerSec-1)); }

    function showPlus(x, y) {
      const plus = document.createElement('div');
      plus.className = 'plus';
      plus.textContent = `+${tapPower}`;
      plus.style.left = x + 'px';
      plus.style.top  = y + 'px';
      document.body.appendChild(plus);
      setTimeout(() => plus.remove(), 1300);
    }

    // Bosish
    hamster.addEventListener('click', e => {
      if (currentEnergy < 0.9) return;
      coins += tapPower;
      currentEnergy -= 1;
      showPlus(e.clientX, e.clientY);
      updateDisplay();
    });

    // Energiya tiklanishi
    setInterval(() => {
      currentEnergy = Math.min(maxEnergy, currentEnergy + (regenPerSec / 10));
      updateDisplay();
    }, 100);

    // Do'kon ochish / yopish
    document.getElementById('shopBtn').onclick = () => {
      updateDisplay();
      modal.style.display = 'flex';
    };

    closeBtn.onclick = () => modal.style.display = 'none';
    modal.onclick = e => { if (e.target === modal) modal.style.display = 'none'; };

    // Sotib olishlar
    document.getElementById('buyPower').onclick = () => {
      const price = getPowerPrice();
      if (coins >= price) {
        coins -= price;
        tapPower++;
        updateDisplay();
      }
    };

    document.getElementById('buyMax').onclick = () => {
      const price = getMaxPrice();
      if (coins >= price) {
        coins -= price;
        maxEnergy += 100;
        currentEnergy = maxEnergy;
        updateDisplay();
      }
    };

    document.getElementById('buyRegen').onclick = () => {
      const price = getRegenPrice();
      if (coins >= price) {
        coins -= price;
        regenPerSec += 0.5;
        updateDisplay();
      }
    };

    // Statistika sahifasi oddiy alert sifatida (yoki konsol)
    document.getElementById('statsBtn').onclick = () => {
      alert(
        `Statistika:\n` +
        `Jami tangalar: ${Math.floor(coins).toLocaleString('uz-UZ')}\n` +
        `Bir bosish kuchi: ${tapPower}\n` +
        `Maks energiya: ${maxEnergy}\n` +
        `Tiklanish tezligi: ${regenPerSec.toFixed(1)}/s`
      );
    };

    // Dastlabki yuklash
    updateDisplay();
 