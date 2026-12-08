/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const today = `${year}-${month}-${day}`;
  const counts = new Map();
  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string' || !task.due || task.due >= today) {
      continue;
    }
    const name = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const assignee = name || 'Chưa giao';
    counts.set(assignee, (counts.get(assignee) || 0) + 1);
  }
  return Object.fromEntries(counts);
}
module.exports = { countOverdueByAssignee };
