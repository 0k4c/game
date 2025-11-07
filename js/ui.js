// ===== UI更新メイン関数 =====
function updateUI() {
    // リソース表示
    document.getElementById('goldAmount').textContent = formatNumber(gameState.gold);
    document.getElementById('goldPerSecond').textContent = formatNumber(calculateGoldPerSecond()) + '/秒';
    document.getElementById('clickValue').textContent = '+' + formatNumber(calculateClickPower());

    // 統計情報
    document.getElementById('totalClicks').textContent = formatNumber(gameState.totalClicks);
    document.getElementById('totalGold').textContent = formatNumber(gameState.totalGoldEarned);
    document.getElementById('playTime').textContent = formatTime(gameState.playTime);

    // プレステージ情報
    document.getElementById('prestigeLevel').textContent = `威光レベル: ${gameState.prestigeLevel}`;
    document.getElementById('prestigeBonus').textContent = `ボーナス: +${(getPrestigeBonus() * 100).toFixed(0)}%`;
    document.getElementById('prestigePoints').textContent = gameState.prestigePoints;

    const nextBonus = (gameState.prestigePoints + 1) * 10;
    document.getElementById('nextBonus').textContent = `+${nextBonus}%`;

    // プレステージボタンの有効/無効
    const prestigeBtn = document.getElementById('prestigeBtn');
    if (canPrestige()) {
        prestigeBtn.disabled = false;
        prestigeBtn.textContent = `威光を得る (+${calculatePrestigePoints()} ポイント)`;
    } else {
        prestigeBtn.disabled = true;
        const needed = 100000000000 - gameState.totalGoldEarned;
        prestigeBtn.textContent = `威光を得る (あと ${formatNumber(needed)})`;
    }

    // 建物アイテムの購入可否更新
    updateBuildingButtons();
}

// ===== 建物リスト描画 =====
function renderBuildings() {
    const buildingsList = document.getElementById('buildingsList');
    buildingsList.innerHTML = '';

    buildingsData.forEach(building => {
        const count = gameState.buildings[building.id] || 0;
        const cost = calculateBuildingCost(building.id);
        const canBuy = gameState.gold >= cost;
        const production = building.baseProduction;

        const buildingItem = document.createElement('div');
        buildingItem.className = `building-item ${!canBuy ? 'disabled' : ''}`;
        buildingItem.id = `building-${building.id}`;

        // 生産量計算（アップグレード込み）
        let actualProduction = production;
        const buildingUpgrade = upgradesData.find(u =>
            u.type === 'building' &&
            u.building === building.id &&
            gameState.upgrades[u.id]
        );
        if (buildingUpgrade) {
            actualProduction *= buildingUpgrade.value;
        }

        // 生産系アップグレード
        let productionMultiplier = 1;
        upgradesData.forEach(upgrade => {
            if (upgrade.type === 'production' && gameState.upgrades[upgrade.id]) {
                productionMultiplier += upgrade.value;
            }
        });
        actualProduction *= productionMultiplier;
        actualProduction *= (1 + getPrestigeBonus());

        buildingItem.innerHTML = `
            <div class="building-header">
                <span class="building-icon">${building.icon}</span>
                <span class="building-name">${building.name}</span>
                <span class="building-count">${count}</span>
            </div>
            <div class="building-info">
                <span class="building-production">⚡ ${formatNumber(actualProduction)}/秒</span>
                <span class="building-cost">💰 ${formatNumber(cost)}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
                ${building.description}
            </div>
        `;

        buildingItem.addEventListener('click', () => buyBuilding(building.id));

        buildingsList.appendChild(buildingItem);
    });
}

// ===== 建物ボタン更新（購入可否） =====
function updateBuildingButtons() {
    buildingsData.forEach(building => {
        const cost = calculateBuildingCost(building.id);
        const canBuy = gameState.gold >= cost;
        const buildingItem = document.getElementById(`building-${building.id}`);

        if (buildingItem) {
            if (canBuy) {
                buildingItem.classList.remove('disabled');
            } else {
                buildingItem.classList.add('disabled');
            }
        }
    });
}

// ===== アップグレードリスト描画 =====
function renderUpgrades() {
    const upgradesList = document.getElementById('upgradesList');
    upgradesList.innerHTML = '';

    // 利用可能なアップグレードのみ表示
    const availableUpgrades = upgradesData.filter(upgrade => {
        return upgrade.requirement() && !gameState.upgrades[upgrade.id];
    });

    // 購入済みアップグレードも表示
    const purchasedUpgrades = upgradesData.filter(upgrade => {
        return gameState.upgrades[upgrade.id];
    });

    // 購入可能なアップグレードを先に表示
    availableUpgrades.forEach(upgrade => {
        const upgradeItem = createUpgradeElement(upgrade, false);
        upgradesList.appendChild(upgradeItem);
    });

    // 購入済みアップグレードを後に表示
    purchasedUpgrades.forEach(upgrade => {
        const upgradeItem = createUpgradeElement(upgrade, true);
        upgradesList.appendChild(upgradeItem);
    });

    if (availableUpgrades.length === 0 && purchasedUpgrades.length === 0) {
        upgradesList.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">アップグレードはまだありません</p>';
    }
}

// ===== アップグレード要素作成 =====
function createUpgradeElement(upgrade, isPurchased) {
    const canBuy = gameState.gold >= upgrade.cost && !isPurchased;

    const upgradeItem = document.createElement('div');
    upgradeItem.className = `upgrade-item ${!canBuy && !isPurchased ? 'disabled' : ''} ${isPurchased ? 'purchased' : ''}`;
    upgradeItem.id = `upgrade-${upgrade.id}`;

    upgradeItem.innerHTML = `
        <div class="upgrade-header">
            <span class="upgrade-icon">${upgrade.icon}</span>
            <span class="upgrade-name">${upgrade.name}</span>
        </div>
        <div class="upgrade-description">${upgrade.description}</div>
        <div class="upgrade-info">
            <span class="upgrade-cost">💰 ${formatNumber(upgrade.cost)}</span>
        </div>
    `;

    if (!isPurchased) {
        upgradeItem.addEventListener('click', () => buyUpgrade(upgrade.id));
    }

    return upgradeItem;
}

// ===== クリックエフェクト表示 =====
function showClickEffect(event, value) {
    const clickEffects = document.getElementById('clickEffects');
    const effect = document.createElement('div');
    effect.className = 'click-effect';
    effect.textContent = '+' + formatNumber(value);

    // クリック位置を取得
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // ランダムな位置オフセット
    const offsetX = (Math.random() - 0.5) * 40;
    const offsetY = (Math.random() - 0.5) * 40;

    effect.style.left = (x + offsetX) + 'px';
    effect.style.top = (y + offsetY) + 'px';

    clickEffects.appendChild(effect);

    // アニメーション終了後に削除
    setTimeout(() => {
        effect.remove();
    }, 1000);
}

// ===== 通知表示 =====
function showNotification(message, type = 'success') {
    const notifications = document.getElementById('notifications');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    notifications.appendChild(notification);

    // 3秒後に削除
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}
