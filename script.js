const cells = [...document.querySelectorAll('.cell')];
const statusEl = document.getElementById('status');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDrawEl = document.getElementById('scoreDraw');
const cardX = document.getElementById('cardX');
const cardO = document.getElementById('cardO');
const roundTag = document.getElementById('roundTag');

const wins = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

let board = Array(9).fill('');
let current = 'X';
let finished = false;
let round = 1;
let scores = { X: 0, O: 0, draw: 0 };

function updateStatus(message) {
  statusEl.innerHTML = message;
}
function updateTurn() {
  const color = current.toLowerCase();
  updateStatus(`<b class="${color}">${current}</b> Jogador ${current}`);
  cardX.classList.toggle('active', current === 'X');
  cardO.classList.toggle('active', current === 'O');
}
function updateScores() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}
function endRound(winner, line) {
  finished = true;
  cells.forEach(cell => cell.disabled = true);
  if (winner) {
    scores[winner]++;
    line.forEach(index => cells[index].classList.add('winner'));
    updateStatus(`<b class="${winner.toLowerCase()}">${winner}</b> Jogador ${winner} venceu!`);
  } else {
    scores.draw++;
    updateStatus('<b class="draw">=</b> Deu velha!');
  }
  updateScores();
  cardX.classList.remove('active');
  cardO.classList.remove('active');
}
function play(index) {
  if (finished || board[index]) return;
  board[index] = current;
  const cell = cells[index];
  cell.textContent = current;
  cell.classList.add(current.toLowerCase());
  cell.disabled = true;

  const winningLine = wins.find(line => line.every(i => board[i] === current));
  if (winningLine) return endRound(current, winningLine);
  if (board.every(Boolean)) return endRound(null);

  current = current === 'X' ? 'O' : 'X';
  updateTurn();
}
function newRound() {
  board = Array(9).fill('');
  current = 'X';
  finished = false;
  round++;
  roundTag.textContent = `RODADA ${round}`;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('x', 'o', 'winner');
  });
  updateTurn();
}
function resetGame() {
  scores = { X: 0, O: 0, draw: 0 };
  round = 0;
  updateScores();
  newRound();
}
cells.forEach(cell => cell.addEventListener('click', () => play(Number(cell.dataset.index))));
document.getElementById('newRound').addEventListener('click', newRound);
document.getElementById('resetGame').addEventListener('click', resetGame);
updateTurn();
