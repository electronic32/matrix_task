const assert = require('assert');
const { 
  getReplacementsNeededCount,
  getMarkedTriples,
} = require('./main.js');

try {
  console.log('Базовые тесты getReplacementsNeededCount:');
  
  assert.strictEqual(getReplacementsNeededCount([1, 2, 3, -1, -2]), 1);
  console.log('✅ Тест 1: серия из 3 положительных подряд');
  
  assert.strictEqual(getReplacementsNeededCount([-1, -2, -3, -4, 5]), 1);
  console.log('✅ Тест 2: серия из 4 отрицательных подряд');
  
  assert.strictEqual(getReplacementsNeededCount([1, 2, 3, -1, -2, -3, 4, 5, 6]), 3);
  console.log('✅ Тест 3: несколько серий');
  
  assert.strictEqual(getReplacementsNeededCount([0, -1, -2, -3]), 1);
  console.log('✅ Тест 4: серия в конце массива');
  
  assert.strictEqual(getReplacementsNeededCount([1, -2, 3, -4, 5]), 0);
  console.log('✅ Тест 5: нет серий');

  console.log('\nТесты для длинных серий:');
  
  assert.strictEqual(getReplacementsNeededCount([1, 1, 1, 1, 1, 1, 1]), 3);
  console.log('✅ Тест 6: серия из 7 элементов');
  
  assert.strictEqual(getReplacementsNeededCount([1, 1, 1, 1, 1, 1, 1, 1]), 3);
  console.log('✅ Тест 7: серия из 8 элементов');

  console.log('\nТесты для серий в конце строки:');
  
  assert.strictEqual(getReplacementsNeededCount([1, 0, 1, 1, 1]), 1);
  console.log('✅ Тест 8: серия в конце с нулем');

  console.log('\nТесты для сложных случаев:');
  
  assert.strictEqual(getReplacementsNeededCount([1, 1, 0, 1, 1, 1]), 1);
  console.log('✅ Тест 9: серия с нулями внутри');

  console.log('\nБазовые тесты getMarkedTriples:');
  
  assert.deepStrictEqual(getMarkedTriples([1, 2, 3, -1, -2]), [true, true, true, false, false]);
  console.log('✅ Тест 1: серия из 3 положительных');
  
  assert.deepStrictEqual(getMarkedTriples([-1, -2, -3, -4, 5]), [true, true, true, true, false]);
  console.log('✅ Тест 2: серия из 4 отрицательных');
  
  assert.deepStrictEqual(
    getMarkedTriples([1, 2, 3, -1, -2, -3, 4, 5, 6]),
    [true, true, true, true, true, true, true, true, true]
  );
  console.log('✅ Тест 3: несколько серий');
  
  assert.deepStrictEqual(getMarkedTriples([0, -1, -2, -3]), [false, true, true, true]);
  console.log('✅ Тест 4: серия в конце массива');
  
  assert.deepStrictEqual(getMarkedTriples([1, -2, 3, -4, 5]), [false, false, false, false, false]);
  console.log('✅ Тест 5: нет серий');

  console.log('\nДополнительные тесты getMarkedTriples:');
  
  assert.deepStrictEqual(
    getMarkedTriples([1, 1, 1, 1, 1, 1, 1]),
    [true, true, true, true, true, true, true]
  );
  console.log('✅ Тест 6: длинная серия');
  
  assert.deepStrictEqual(
    getMarkedTriples([1, 1, 1, 0, -1, -1, -1, 0, 1, 1, 1]),
    [true, true, true, false, true, true, true, false, true, true, true]
  );
  console.log('✅ Тест 7: сложный случай');

  console.log('\nВсе тесты пройдены успешно!');
  
} catch (err) {
  console.error('\nТест провален:', err);
}