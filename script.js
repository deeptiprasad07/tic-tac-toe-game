const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const toggleModeBtn = document.getElementById('toggleMode');
const modeSelect = document.getElementById('mode');

let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let currentPlayer = 'X';
const human = 'X';
const ai = 'O';

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function createBoard() {
    boardElement.innerHTML = '';
    board.forEach((cell, index) => {
        const cellDiv = document.createElement('div');
        cellDiv.classList.add('cell');
        cellDiv.dataset.index = index;
        cellDiv.textContent = cell;
        if (cell !== '') cellDiv.classList.add('taken');
        cellDiv.addEventListener('click', handleMove);
        boardElement.appendChild(cellDiv);
    });
}

function handleMove(e) {
    const index = e.target.dataset.index;
    if (!gameActive || board[index] !== '') return;

    if (modeSelect.value === 'single') {
        makeMove(index, human);
        if (gameActive) setTimeout(aiMove, 300);
    } else {
        makeMove(index, currentPlayer);
        if (gameActive) {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            statusElement.textContent = `Player ${currentPlayer}'s turn`;
        }
    }
}

function aiMove() {
    const available = board.map((val, idx) => val === '' ? idx : null).filter(v => v !== null);
    if (available.length === 0) return;
    const choice = available[Math.floor(Math.random() * available.length)];
    makeMove(choice, ai);
}

function makeMove(index, player) {
    board[index] = player;
    createBoard();

    if (checkWin(player)) {
        statusElement.textContent = player === human && modeSelect.value === 'single'
            ? '🎉 You win!' 
            : player === ai 
            ? '🤖 player2 wins!' 
            : `🎉 Player ${player} wins!`;
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== '')) {
        statusElement.textContent = "🤝 It's a draw!";
        gameActive = false;
        return;
    }

    if (modeSelect.value === 'single' && player === human) {
        statusElement.textContent = "🤖 AI's turn";
    } else if (modeSelect.value === 'single' && player === ai) {
        statusElement.textContent = "Your turn (X)";
    }
}

function checkWin(player) {
    return winningConditions.some(condition =>
        condition.every(index => board[index] === player)
    );
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    statusElement.textContent = modeSelect.value === 'single' ? "Your turn (X)" : "Player X's turn";
    createBoard();
}

toggleModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleModeBtn.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
});

resetBtn.addEventListener('click', resetGame);
modeSelect.addEventListener('change', resetGame);

// Init
createBoard();