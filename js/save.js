// ===== セーブ機能 =====
function saveGame() {
    try {
        const saveData = {
            gold: gameState.gold,
            goldPerSecond: gameState.goldPerSecond,
            clickPower: gameState.clickPower,
            totalClicks: gameState.totalClicks,
            totalGoldEarned: gameState.totalGoldEarned,
            playTime: gameState.playTime,
            prestigeLevel: gameState.prestigeLevel,
            prestigePoints: gameState.prestigePoints,
            buildings: gameState.buildings,
            upgrades: gameState.upgrades,
            startTime: gameState.startTime,
            lastSaveTime: Date.now(),
            version: '1.0.0'
        };

        const saveString = JSON.stringify(saveData);
        localStorage.setItem('idleEmpireBuilderSave', saveString);

        console.log('✅ ゲームをセーブしました');
        return true;
    } catch (error) {
        console.error('❌ セーブエラー:', error);
        showNotification('セーブに失敗しました', 'error');
        return false;
    }
}

// ===== ロード機能 =====
function loadGame() {
    try {
        const saveString = localStorage.getItem('idleEmpireBuilderSave');

        if (!saveString) {
            console.log('💾 セーブデータが見つかりません（新規ゲーム）');
            return false;
        }

        const saveData = JSON.parse(saveString);

        // データの復元
        gameState.gold = saveData.gold || 0;
        gameState.goldPerSecond = saveData.goldPerSecond || 0;
        gameState.clickPower = saveData.clickPower || 1;
        gameState.totalClicks = saveData.totalClicks || 0;
        gameState.totalGoldEarned = saveData.totalGoldEarned || 0;
        gameState.playTime = saveData.playTime || 0;
        gameState.prestigeLevel = saveData.prestigeLevel || 0;
        gameState.prestigePoints = saveData.prestigePoints || 0;
        gameState.buildings = saveData.buildings || {};
        gameState.upgrades = saveData.upgrades || {};
        gameState.startTime = saveData.startTime || Date.now();

        // 放置時間のボーナス計算
        if (saveData.lastSaveTime) {
            const offlineTime = Date.now() - saveData.lastSaveTime;
            const offlineSeconds = offlineTime / 1000;

            // 最大24時間分のオフライン収益
            const maxOfflineSeconds = 24 * 60 * 60;
            const actualOfflineSeconds = Math.min(offlineSeconds, maxOfflineSeconds);

            const offlineGold = calculateGoldPerSecond() * actualOfflineSeconds;

            if (offlineGold > 0) {
                gameState.gold += offlineGold;
                gameState.totalGoldEarned += offlineGold;

                const hours = Math.floor(actualOfflineSeconds / 3600);
                const minutes = Math.floor((actualOfflineSeconds % 3600) / 60);

                showNotification(
                    `おかえりなさい！放置時間: ${hours}時間${minutes}分\n獲得ゴールド: ${formatNumber(offlineGold)}`,
                    'success'
                );

                console.log(`💰 オフライン収益: ${formatNumber(offlineGold)} (${hours}h ${minutes}m)`);
            }
        }

        console.log('✅ ゲームをロードしました');
        return true;
    } catch (error) {
        console.error('❌ ロードエラー:', error);
        showNotification('ロードに失敗しました', 'error');
        return false;
    }
}

// ===== 自動セーブ =====
function autoSave() {
    saveGame();
    console.log('💾 自動セーブ完了');
}

// ===== セーブデータのエクスポート =====
function exportSave() {
    try {
        const saveString = localStorage.getItem('idleEmpireBuilderSave');
        if (!saveString) {
            showNotification('セーブデータがありません', 'error');
            return;
        }

        // Base64エンコード
        const encoded = btoa(saveString);

        // クリップボードにコピー
        navigator.clipboard.writeText(encoded).then(() => {
            showNotification('セーブデータをクリップボードにコピーしました', 'success');
        }).catch(() => {
            // フォールバック: テキストエリアに表示
            const textarea = document.createElement('textarea');
            textarea.value = encoded;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showNotification('セーブデータをコピーしました', 'success');
        });

        console.log('📤 セーブデータをエクスポートしました');
    } catch (error) {
        console.error('❌ エクスポートエラー:', error);
        showNotification('エクスポートに失敗しました', 'error');
    }
}

// ===== セーブデータのインポート =====
function importSave(encoded) {
    try {
        // Base64デコード
        const saveString = atob(encoded);

        // JSONパース（検証）
        JSON.parse(saveString);

        // LocalStorageに保存
        localStorage.setItem('idleEmpireBuilderSave', saveString);

        // ゲームをリロード
        location.reload();

        console.log('📥 セーブデータをインポートしました');
    } catch (error) {
        console.error('❌ インポートエラー:', error);
        showNotification('無効なセーブデータです', 'error');
    }
}

// ===== ページ離脱時の自動セーブ =====
window.addEventListener('beforeunload', () => {
    saveGame();
});

// ===== ページ非表示時の自動セーブ =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveGame();
    }
});
