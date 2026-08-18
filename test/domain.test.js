import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStockBalance, stockStatus, validateCompletedWorklog } from '../src/domain.js';

test('completed worklog requires a resolution', () => {
  assert.equal(validateCompletedWorklog({ status: 'Completed', resolution: '' }), 'งานที่เสร็จแล้วต้องระบุผลลัพธ์');
});

test('worklog end time cannot precede start time', () => {
  assert.equal(validateCompletedWorklog({ status: 'In Progress', startedAt: '10:00', completedAt: '09:00' }), 'เวลาสิ้นสุดต้องไม่ก่อนเวลาเริ่ม');
});

test('stock movement calculates receive and issue balances', () => {
  assert.equal(calculateStockBalance(5, 'Receive', 2), 7);
  assert.equal(calculateStockBalance(5, 'Issue', 2), 3);
});

test('stock movement prevents a negative balance', () => {
  assert.throws(() => calculateStockBalance(1, 'Issue', 2), /เบิกเกิน/);
});

test('stock status follows quantity and reorder point', () => {
  assert.equal(stockStatus(0, 5), 'Out of Stock');
  assert.equal(stockStatus(2, 5), 'Low Stock');
  assert.equal(stockStatus(6, 5), 'Available');
});
