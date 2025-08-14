const ROWS = 10, COLS = 10;

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
  bgMagenta: '\x1b[45m',
};

const sameSign = (a, b) =>
  a !== 0 && b !== 0 && Math.sign(a) === Math.sign(b);

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateMatrix(rows, cols, min, max) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => getRandomNumber(min, max))
  );
}

function findGlobalMin(matrix) {
  return matrix.reduce(
    (acc, row, idx) => {
      const localMin = Math.min(...row);
      if (localMin < acc.value) return { value: localMin, rowIndex: idx };
      return acc;
    },
    { value: Infinity, rowIndex: -1 }
  );
}

function getMinPositiveInRow(row) {
  const positives = row.filter(x => x > 0);
  return positives.length ? Math.min(...positives) : null;
}

function getReplacementsNeededCount(row) {
  let count = 0;
  let streak = 1;

  for (let i = 1; i <= row.length; i++) {
    if (i < row.length && sameSign(row[i], row[i - 1])) {
      streak++;
    } else {
      if (streak >= 3) {
        count += Math.ceil((streak - 2) / 2);
      }
      streak = 1;
    }
  }

  return count;
}

function getMarkedTriples(row) {
  const marked = Array(row.length).fill(false);
  let streak = 1;

  for (let i = 1; i <= row.length; i++) {
    if (i < row.length && sameSign(row[i], row[i - 1])) {
      streak++;
    } else {
      if (streak >= 3) {
        for (let j = i - streak; j < i; j++) marked[j] = true;
      }
      streak = 1;
    }
  }
  return marked;
}

function formatCell(num, isMinPositive, isInTriple) {
  const color = num === 0 ? colors.cyan : num > 0 ? colors.green : colors.red;
  let str = num.toString().padStart(4, ' ');
  if (isMinPositive) str = colors.bold + str + colors.reset;
  if (isInTriple) str = colors.bgMagenta + str + colors.reset;
  return color + str + colors.reset;
}

const matrix = generateMatrix(ROWS, COLS, -100, 100);
const { value: minVal, rowIndex: minRowIndex } = findGlobalMin(matrix);

matrix.forEach((row, r) => {
  const mark = r === minRowIndex ? colors.yellow + '*' + colors.reset : ' ';
  const minPos = getMinPositiveInRow(row);
  const replacements = getReplacementsNeededCount(row);
  const triples = getMarkedTriples(row);

  const rowStr = row
    .map((num, i) => formatCell(num, minPos !== null && num === minPos, triples[i]))
    .join(' ');

  console.log(`${mark} [${rowStr}]  | min+ = ${minPos ?? '—'}  | replace: ${replacements}`);
});

console.log(`\nМинимальное число: ${colors.bold}${minVal}${colors.reset} (строка ${minRowIndex + 1})`);

module.exports = {
  getReplacementsNeededCount,
  getMarkedTriples,
};