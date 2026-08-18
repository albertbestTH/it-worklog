export function validateCompletedWorklog(worklog) {
  if (worklog.status === 'Completed' && !worklog.resolution?.trim()) {
    return 'งานที่เสร็จแล้วต้องระบุผลลัพธ์';
  }
  if (worklog.startedAt && worklog.completedAt && worklog.completedAt < worklog.startedAt) {
    return 'เวลาสิ้นสุดต้องไม่ก่อนเวลาเริ่ม';
  }
  return null;
}

export function calculateStockBalance(current, type, quantity) {
  const increase = ['Receive', 'Return', 'Adjustment Increase'].includes(type);
  const balance = Number(current) + (increase ? Number(quantity) : -Number(quantity));
  if (!Number.isFinite(balance) || Number(quantity) <= 0) throw new Error('จำนวนต้องมากกว่า 0');
  if (balance < 0) throw new Error('ไม่สามารถเบิกเกินจำนวนคงเหลือได้');
  return balance;
}

export function stockStatus(quantity, reorderPoint) {
  if (quantity === 0) return 'Out of Stock';
  return quantity <= reorderPoint ? 'Low Stock' : 'Available';
}
