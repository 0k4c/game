// ===== ゲームステート =====
const gameState = {
    gold: 0,
    goldPerSecond: 0,
    clickPower: 1,
    totalClicks: 0,
    totalGoldEarned: 0,
    playTime: 0,
    prestigeLevel: 0,
    prestigePoints: 0,
    buildings: {},
    upgrades: {},
    startTime: Date.now(),
    lastUpdate: Date.now()
};

// ===== 建物データ =====
const buildingsData = [
    {
        id: 'cursor',
        name: '農民',
        icon: '👨‍🌾',
        baseCost: 15,
        baseProduction: 0.1,
        costMultiplier: 1.15,
        description: '畑を耕してゴールドを生産'
    },
    {
        id: 'grandma',
        name: '鍛冶屋',
        icon: '🔨',
        baseCost: 100,
        baseProduction: 1,
        costMultiplier: 1.15,
        description: '武器を作ってゴールドを稼ぐ'
    },
    {
        id: 'farm',
        name: '農場',
        icon: '🌾',
        baseCost: 1100,
        baseProduction: 8,
        costMultiplier: 1.15,
        description: '大規模な農業生産'
    },
    {
        id: 'mine',
        name: '鉱山',
        icon: '⛏️',
        baseCost: 12000,
        baseProduction: 47,
        costMultiplier: 1.15,
        description: '地下から貴重な鉱石を採掘'
    },
    {
        id: 'factory',
        name: '工場',
        icon: '🏭',
        baseCost: 130000,
        baseProduction: 260,
        costMultiplier: 1.15,
        description: '機械化された大量生産'
    },
    {
        id: 'bank',
        name: '銀行',
        icon: '🏦',
        baseCost: 1400000,
        baseProduction: 1400,
        costMultiplier: 1.15,
        description: '投資と融資で利益を生む'
    },
    {
        id: 'temple',
        name: '神殿',
        icon: '⛩️',
        baseCost: 20000000,
        baseProduction: 7800,
        costMultiplier: 1.15,
        description: '信仰の力でゴールドを生成'
    },
    {
        id: 'wizard',
        name: '魔法使いの塔',
        icon: '🧙‍♂️',
        baseCost: 330000000,
        baseProduction: 44000,
        costMultiplier: 1.15,
        description: '魔法の力で金を創造'
    },
    {
        id: 'portal',
        name: '次元の門',
        icon: '🌀',
        baseCost: 5100000000,
        baseProduction: 260000,
        costMultiplier: 1.15,
        description: '異次元からゴールドを召喚'
    },
    {
        id: 'timemachine',
        name: 'タイムマシン',
        icon: '⏰',
        baseCost: 75000000000,
        baseProduction: 1600000,
        costMultiplier: 1.15,
        description: '過去と未来から富を持ち帰る'
    },
    {
        id: 'antimatter',
        name: '反物質炉',
        icon: '⚛️',
        baseCost: 1000000000000,
        baseProduction: 10000000,
        costMultiplier: 1.15,
        description: '物質と反物質からエネルギーとゴールドを生成'
    },
    {
        id: 'prism',
        name: '虹のプリズム',
        icon: '🌈',
        baseCost: 14000000000000,
        baseProduction: 65000000,
        costMultiplier: 1.15,
        description: '光を富に変換する究極の装置'
    }
];

// ===== アップグレードデータ =====
const upgradesData = [
    // クリック系アップグレード
    {
        id: 'click1',
        name: '強化された指',
        icon: '👆',
        cost: 100,
        description: 'クリック効率 +1',
        type: 'click',
        value: 1,
        requirement: () => gameState.totalClicks >= 10
    },
    {
        id: 'click2',
        name: '鋼鉄の拳',
        icon: '✊',
        cost: 500,
        description: 'クリック効率 +5',
        type: 'click',
        value: 5,
        requirement: () => gameState.totalClicks >= 100
    },
    {
        id: 'click3',
        name: '神の一撃',
        icon: '💪',
        cost: 10000,
        description: 'クリック効率 +25',
        type: 'click',
        value: 25,
        requirement: () => gameState.totalClicks >= 1000
    },
    {
        id: 'click4',
        name: '宇宙の力',
        icon: '🌟',
        cost: 100000,
        description: 'クリック効率 +100',
        type: 'click',
        value: 100,
        requirement: () => gameState.totalClicks >= 5000
    },

    // 生産系アップグレード
    {
        id: 'prod1',
        name: '効率化',
        icon: '📈',
        cost: 1000,
        description: '全生産 +10%',
        type: 'production',
        value: 0.1,
        requirement: () => gameState.goldPerSecond >= 10
    },
    {
        id: 'prod2',
        name: '自動化',
        icon: '🤖',
        cost: 50000,
        description: '全生産 +25%',
        type: 'production',
        value: 0.25,
        requirement: () => gameState.goldPerSecond >= 100
    },
    {
        id: 'prod3',
        name: 'AI最適化',
        icon: '🧠',
        cost: 500000,
        description: '全生産 +50%',
        type: 'production',
        value: 0.5,
        requirement: () => gameState.goldPerSecond >= 1000
    },
    {
        id: 'prod4',
        name: '量子加速',
        icon: '⚡',
        cost: 10000000,
        description: '全生産 +100%',
        type: 'production',
        value: 1.0,
        requirement: () => gameState.goldPerSecond >= 10000
    },

    // 建物特化アップグレード
    {
        id: 'cursor_upgrade',
        name: '農業革命',
        icon: '🌱',
        cost: 500,
        description: '農民の生産性が2倍',
        type: 'building',
        building: 'cursor',
        value: 2,
        requirement: () => (gameState.buildings.cursor || 0) >= 10
    },
    {
        id: 'grandma_upgrade',
        name: '伝説の鍛冶技術',
        icon: '⚔️',
        cost: 5000,
        description: '鍛冶屋の生産性が2倍',
        type: 'building',
        building: 'grandma',
        value: 2,
        requirement: () => (gameState.buildings.grandma || 0) >= 10
    },
    {
        id: 'farm_upgrade',
        name: '遺伝子組み換え作物',
        icon: '🧬',
        cost: 50000,
        description: '農場の生産性が2倍',
        type: 'building',
        building: 'farm',
        value: 2,
        requirement: () => (gameState.buildings.farm || 0) >= 10
    },
    {
        id: 'mine_upgrade',
        name: 'ダイヤモンド鉱脈',
        icon: '💎',
        cost: 500000,
        description: '鉱山の生産性が2倍',
        type: 'building',
        building: 'mine',
        value: 2,
        requirement: () => (gameState.buildings.mine || 0) >= 10
    }
];

// ===== 初期化 =====
function initGame() {
    // 建物の初期化
    buildingsData.forEach(building => {
        if (!(building.id in gameState.buildings)) {
            gameState.buildings[building.id] = 0;
        }
    });

    // アップグレードの初期化
    upgradesData.forEach(upgrade => {
        if (!(upgrade.id in gameState.upgrades)) {
            gameState.upgrades[upgrade.id] = false;
        }
    });

    // セーブデータの読み込み
    loadGame();

    // UI初期化
    updateUI();
    renderBuildings();
    renderUpgrades();

    // ゲームループ開始
    setInterval(gameLoop, 100); // 100ms毎に更新
    setInterval(autoSave, 30000); // 30秒毎に自動セーブ

    // イベントリスナー
    setupEventListeners();

    console.log('🎮 Idle Empire Builder 起動完了！');
}

// ===== ゲームループ =====
function gameLoop() {
    const now = Date.now();
    const deltaTime = (now - gameState.lastUpdate) / 1000; // 秒単位
    gameState.lastUpdate = now;

    // 自動生産
    const production = calculateGoldPerSecond() * deltaTime;
    gameState.gold += production;
    gameState.totalGoldEarned += production;

    // プレイ時間更新
    gameState.playTime = Math.floor((now - gameState.startTime) / 1000);

    // UI更新
    updateUI();
}

// ===== クリック処理 =====
function handleClick(event) {
    const clickValue = calculateClickPower();
    gameState.gold += clickValue;
    gameState.totalGoldEarned += clickValue;
    gameState.totalClicks++;

    // クリックエフェクト表示
    showClickEffect(event, clickValue);

    // UI更新
    updateUI();
    checkUpgradeAvailability();
}

// ===== 建物購入 =====
function buyBuilding(buildingId) {
    const building = buildingsData.find(b => b.id === buildingId);
    if (!building) return;

    const cost = calculateBuildingCost(buildingId);

    if (gameState.gold >= cost) {
        gameState.gold -= cost;
        gameState.buildings[buildingId]++;

        updateUI();
        renderBuildings();
        checkUpgradeAvailability();

        showNotification(`${building.icon} ${building.name}を購入しました！`, 'success');
    } else {
        showNotification('ゴールドが足りません！', 'error');
    }
}

// ===== アップグレード購入 =====
function buyUpgrade(upgradeId) {
    const upgrade = upgradesData.find(u => u.id === upgradeId);
    if (!upgrade || gameState.upgrades[upgradeId]) return;

    if (gameState.gold >= upgrade.cost) {
        gameState.gold -= upgrade.cost;
        gameState.upgrades[upgradeId] = true;

        // アップグレード効果を適用
        applyUpgrade(upgrade);

        updateUI();
        renderUpgrades();

        showNotification(`${upgrade.icon} ${upgrade.name}を購入しました！`, 'success');
    } else {
        showNotification('ゴールドが足りません！', 'error');
    }
}

// ===== アップグレード効果適用 =====
function applyUpgrade(upgrade) {
    if (upgrade.type === 'click') {
        gameState.clickPower += upgrade.value;
    }
    // 生産系と建物系は計算時に反映される
}

// ===== プレステージ処理 =====
function doPrestige() {
    if (!canPrestige()) {
        showNotification('プレステージするには最低1000億ゴールドが必要です', 'error');
        return;
    }

    if (!confirm('本当にプレステージしますか？全ての進行状況がリセットされますが、永続的なボーナスを獲得します。')) {
        return;
    }

    // プレステージポイント計算
    const points = calculatePrestigePoints();
    gameState.prestigePoints += points;
    gameState.prestigeLevel++;

    // リセット
    gameState.gold = 0;
    gameState.totalClicks = 0;
    gameState.totalGoldEarned = 0;
    gameState.clickPower = 1;
    gameState.startTime = Date.now();

    // 建物とアップグレードをリセット
    buildingsData.forEach(building => {
        gameState.buildings[building.id] = 0;
    });
    upgradesData.forEach(upgrade => {
        gameState.upgrades[upgrade.id] = false;
    });

    // UI更新
    updateUI();
    renderBuildings();
    renderUpgrades();

    showNotification(`✨ プレステージ完了！ +${points} 威光ポイント`, 'success');
}

// ===== 計算関数 =====
function calculateClickPower() {
    let power = gameState.clickPower;
    // プレステージボーナス
    power *= (1 + getPrestigeBonus());
    return Math.floor(power);
}

function calculateGoldPerSecond() {
    let total = 0;

    buildingsData.forEach(building => {
        const count = gameState.buildings[building.id] || 0;
        if (count > 0) {
            let production = building.baseProduction * count;

            // 建物特化アップグレード
            const buildingUpgrade = upgradesData.find(u =>
                u.type === 'building' &&
                u.building === building.id &&
                gameState.upgrades[u.id]
            );
            if (buildingUpgrade) {
                production *= buildingUpgrade.value;
            }

            total += production;
        }
    });

    // 生産系アップグレード
    let productionMultiplier = 1;
    upgradesData.forEach(upgrade => {
        if (upgrade.type === 'production' && gameState.upgrades[upgrade.id]) {
            productionMultiplier += upgrade.value;
        }
    });
    total *= productionMultiplier;

    // プレステージボーナス
    total *= (1 + getPrestigeBonus());

    gameState.goldPerSecond = total;
    return total;
}

function calculateBuildingCost(buildingId) {
    const building = buildingsData.find(b => b.id === buildingId);
    const count = gameState.buildings[buildingId] || 0;
    return Math.floor(building.baseCost * Math.pow(building.costMultiplier, count));
}

function getPrestigeBonus() {
    return gameState.prestigePoints * 0.1; // 10%ずつボーナス
}

function calculatePrestigePoints() {
    // 総獲得ゴールドに基づいてポイント計算
    return Math.floor(gameState.totalGoldEarned / 100000000000); // 1000億ゴールドで1ポイント
}

function canPrestige() {
    return gameState.totalGoldEarned >= 100000000000; // 1000億ゴールド
}

// ===== ユーティリティ関数 =====
function formatNumber(num) {
    if (num < 1000) return Math.floor(num).toString();
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
    if (num < 1000000000000) return (num / 1000000000).toFixed(1) + 'B';
    if (num < 1000000000000000) return (num / 1000000000000).toFixed(1) + 'T';
    return (num / 1000000000000000).toFixed(1) + 'Q';
}

function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
        return `${hours}時間 ${minutes}分`;
    } else if (minutes > 0) {
        return `${minutes}分 ${secs}秒`;
    } else {
        return `${secs}秒`;
    }
}

function checkUpgradeAvailability() {
    upgradesData.forEach(upgrade => {
        if (!gameState.upgrades[upgrade.id] && upgrade.requirement()) {
            // 新しいアップグレードが利用可能になった
            renderUpgrades();
        }
    });
}

// ===== イベントリスナー設定 =====
function setupEventListeners() {
    // メインクリックボタン
    document.getElementById('mainClickBtn').addEventListener('click', handleClick);

    // プレステージボタン
    document.getElementById('prestigeBtn').addEventListener('click', doPrestige);

    // ゲーム管理ボタン
    document.getElementById('saveBtn').addEventListener('click', () => {
        saveGame();
        showNotification('ゲームをセーブしました', 'success');
    });

    document.getElementById('loadBtn').addEventListener('click', () => {
        loadGame();
        updateUI();
        renderBuildings();
        renderUpgrades();
        showNotification('ゲームをロードしました', 'success');
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm('本当にゲームをリセットしますか？全てのデータが失われます！')) {
            resetGame();
            showNotification('ゲームをリセットしました', 'warning');
        }
    });
}

// ===== リセット処理 =====
function resetGame() {
    localStorage.removeItem('idleEmpireBuilderSave');
    location.reload();
}

// ページ読み込み時に初期化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
