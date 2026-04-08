/**
 * 闪耀翻翻乐 - 核心游戏逻辑
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 游戏配置 ---
    const emojis = ['🚀', '🎨', '🎮', '🍕', '🌈', '🥑', '👾', '🎸'];
    let cards = [...emojis, ...emojis]; // 生成 8 对卡片
    
    // --- DOM 元素 ---
    const gameBoard = document.getElementById('game-board');
    const timerDisplay = document.getElementById('timer');
    const movesDisplay = document.getElementById('moves');
    const scoreDisplay = document.getElementById('score');
    const restartBtn = document.getElementById('restart-btn');
    const winModal = document.getElementById('win-modal');
    const playAgainBtn = document.getElementById('play-again-btn');
    const finalTime = document.getElementById('final-time');
    const finalMoves = document.getElementById('final-moves');

    // --- 游戏状态 ---
    let flippedCards = [];
    let matchedCount = 0;
    let moves = 0;
    let timer = null;
    let seconds = 0;
    let isLocked = false;

    // --- 初始化游戏 ---
    function initGame() {
        // 重置状态
        gameBoard.innerHTML = '';
        flippedCards = [];
        matchedCount = 0;
        moves = 0;
        seconds = 0;
        isLocked = false;
        
        movesDisplay.textContent = moves;
        scoreDisplay.textContent = `0/${emojis.length}`;
        timerDisplay.textContent = '00:00';
        clearInterval(timer);
        timer = null;
        
        // 洗牌
        shuffle(cards);
        
        // 创建卡片
        cards.forEach((emoji, index) => {
            const card = createCard(emoji, index);
            gameBoard.appendChild(card);
        });

        winModal.classList.remove('active');
    }

    // --- Fisher-Yates 洗牌算法 ---
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // --- 创建卡片 DOM ---
    function createCard(emoji, index) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.dataset.index = index;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">${emoji}</div>
        `;

        card.addEventListener('click', () => flipCard(card));
        return card;
    }

    // --- 翻牌逻辑 ---
    function flipCard(card) {
        // 防止：点击已匹配卡片、点击已翻开卡片、动画过程中点击、超过2张卡片
        if (isLocked || card.classList.contains('flipped') || card.classList.contains('matched')) return;

        // 启动计时器
        if (!timer) startTimer();

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    // --- 匹配检查 ---
    function checkMatch() {
        isLocked = true;
        moves++;
        movesDisplay.textContent = moves;

        const [card1, card2] = flippedCards;
        const isMatch = card1.dataset.emoji === card2.dataset.emoji;

        if (isMatch) {
            handleMatch(card1, card2);
        } else {
            handleUnmatch(card1, card2);
        }
    }

    // --- 匹配成功处理 ---
    function handleMatch(card1, card2) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCount++;
        scoreDisplay.textContent = `${matchedCount}/${emojis.length}`;
        flippedCards = [];
        isLocked = false;

        // 检查是否获胜
        if (matchedCount === emojis.length) {
            endGame();
        }
    }

    // --- 匹配失败处理 ---
    function handleUnmatch(card1, card2) {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }

    // --- 计时器 ---
    function startTimer() {
        timer = setInterval(() => {
            seconds++;
            const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
            const secs = (seconds % 60).toString().padStart(2, '0');
            timerDisplay.textContent = `${mins}:${secs}`;
        }, 1000);
    }

    // --- 游戏结束 ---
    function endGame() {
        clearInterval(timer);
        finalTime.textContent = timerDisplay.textContent;
        finalMoves.textContent = moves;
        
        setTimeout(() => {
            winModal.classList.add('active');
        }, 500);
    }

    // --- 事件监听 ---
    restartBtn.addEventListener('click', initGame);
    playAgainBtn.addEventListener('click', initGame);

    // 初始启动
    initGame();
});
