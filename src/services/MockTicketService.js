const STORAGE_KEY = 'ticketapp_tickets';
const STATUSES = ['open', 'in_progress', 'closed'];

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!parsed.length) {
      const now = new Date().toISOString();
      const seed = [
        { id: generateId(), title: 'Cannot login to account', status: 'open', description: 'User reports invalid credentials.', createdAt: now },
        { id: generateId(), title: 'Payment page slow', status: 'in_progress', description: 'Investigating network latency.', createdAt: now },
        { id: generateId(), title: 'Typo on landing', status: 'closed', description: 'Fixed copy in hero.', createdAt: now },
      ];
      writeStore(seed);
      return seed;
    }
    return parsed;
  } catch {
    return [];
  }
}

function writeStore(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

export function listTickets() { return readStore(); }

export function createTicket(data) {
  const errors = {};
  if (!data.title || !data.title.trim()) errors.title = 'Title is required.';
  if (data.status && !STATUSES.includes(data.status)) errors.status = 'Status must be open, in_progress, or closed.';
  if (Object.keys(errors).length) return { ok: false, errors };
  const ticket = {
    id: generateId(),
    title: data.title.trim(),
    status: data.status || 'open',
    description: (data.description || '').trim(),
    createdAt: new Date().toISOString(),
  };
  const tickets = readStore();
  tickets.unshift(ticket);
  writeStore(tickets);
  return { ok: true, ticket };
}

export function updateTicket(id, data) {
  const tickets = readStore();
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return { ok: false, errors: { general: 'Ticket not found.' } };
  const errors = {};
  if (data.title !== undefined && !data.title.trim()) errors.title = 'Title is required.';
  if (data.status !== undefined && !STATUSES.includes(data.status)) errors.status = 'Status must be open, in_progress, or closed.';
  if (Object.keys(errors).length) return { ok: false, errors };
  const existing = tickets[idx];
  tickets[idx] = {
    ...existing,
    ...data,
    title: data.title !== undefined ? data.title.trim() : existing.title,
    description: data.description !== undefined ? data.description.trim() : existing.description,
  };
  writeStore(tickets);
  return { ok: true, ticket: tickets[idx] };
}

export function deleteTicket(id) {
  const tickets = readStore();
  writeStore(tickets.filter(t => t.id !== id));
  return { ok: true };
}

export const TicketStatuses = STATUSES;


