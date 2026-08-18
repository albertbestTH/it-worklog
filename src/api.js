const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, { credentials: 'include', headers: { 'Content-Type': 'application/json', ...options.headers }, ...options });
  if (response.status === 204) return null;
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.message ?? `API request failed (${response.status})`);
  return payload;
}

const json = body => JSON.stringify(body);
const date = value => value?.slice(0, 10) ?? '';
const clock = value => value?.includes('T') ? value.slice(11, 16) : value ?? '';
const worklog = (item, assignee = '') => ({ ...item, workDate: date(item.workDate), startedAt: clock(item.startedAt), completedAt: clock(item.completedAt), assignee: item.assignee?.name ?? item.assignee ?? assignee });
const project = (item, owner = '') => ({ ...item, startDate: date(item.startDate), dueDate: date(item.dueDate), owner: item.owner?.name ?? item.owner ?? owner });

export const api = {
  me: () => request('/auth/me'), login: (email, password) => request('/auth/login', { method: 'POST', body: json({ email, password }) }), logout: () => request('/auth/logout', { method: 'POST' }), overview: () => request('/reports/overview'),
  createWorklog: body => request('/worklogs', { method: 'POST', body: json(body) }).then(item => worklog(item, body.assignee)),
  updateWorklog: (id, body) => request(`/worklogs/${id}`, { method: 'PATCH', body: json(body) }).then(item => worklog(item, body.assignee)),
  deleteWorklog: id => request(`/worklogs/${id}`, { method: 'DELETE' }),
  createProject: body => request('/projects', { method: 'POST', body: json(body) }).then(item => project(item, body.owner)),
  updateProject: (id, body) => request(`/projects/${id}`, { method: 'PATCH', body: json(body) }).then(item => project(item, body.owner)),
  createStockItem: body => request('/stock/items', { method: 'POST', body: json(body) }),
  createStockMovement: (id, body) => request(`/stock/items/${id}/movements`, { method: 'POST', body: json(body) })
};
