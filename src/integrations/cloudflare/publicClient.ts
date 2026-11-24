type Row = Record<string, any>;
const unavailable = () => ({ data: null, error: { message: '페이지 준비중입니다.', code: 'PREPARING' }, count: null });
const cache = new Map<string, Promise<Row[]>>();
// After an admin save, this browser skips its HTTP cache for that collection for a few
// minutes (other pages and reloads included), so the admin sees the change right away.
const STALE_KEY = 'kaec-stale:';
const staleSince = (table: string) => { try { return Number(localStorage.getItem(STALE_KEY + table) || 0); } catch { return 0; } };
const markStale = (table: string) => { cache.delete(table); try { localStorage.setItem(STALE_KEY + table, String(Date.now())); } catch { /* private mode */ } };
class PublicQuery implements PromiseLike<any> {
  private filters: ((row: Row) => boolean)[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private columns = '*';
  private head = false;
  private max = Infinity;
  private mode = 'many';
  private writable = false;
  private action: 'insert' | 'update' | 'delete' | 'upsert' | null = null;
  private values: unknown = null;
  private match: Record<string, unknown> = {};
  constructor(private table: string) {}
  select(columns = '*', options: { head?: boolean } = {}) { this.columns = columns; this.head = !!options.head; return this; }
  eq(column: string, value: unknown) { this.match[column] = value; this.filters.push(r => r[column] === value); return this; }
  neq(column: string, value: unknown) { this.filters.push(r => r[column] !== value); return this; }
  in(column: string, values: unknown[]) { this.filters.push(r => values.includes(r[column])); return this; }
  order(column: string, options: { ascending?: boolean } = {}) { this.orders.push({ column, ascending: options.ascending !== false }); return this; }
  limit(n: number) { this.max = Math.max(0, n); return this; }
  single() { this.mode = 'single'; return this; }
  maybeSingle() { this.mode = 'maybe'; return this; }
  or(expression: string) {
    const clauses = expression.split(',').map(c => {
      const [column, operator, ...rest] = c.split('.');
      const value = rest.join('.');
      if (operator === 'ilike') return (r: Row) => String(r[column] ?? '').toLowerCase().includes(value.replace(/^%|%$/g, '').toLowerCase());
      if (operator === 'is' && value === 'null') return (r: Row) => r[column] == null;
      if (operator === 'gte') return (r: Row) => r[column] >= value;
      if (operator === 'lte') return (r: Row) => r[column] <= value;
      throw new Error('Unsupported public query');
    });
    this.filters.push(r => clauses.some(c => c(r))); return this;
  }
  insert(values: unknown) { this.writable = true; this.action = 'insert'; this.values = values; return this; }
  update(values: unknown) { this.writable = true; this.action = 'update'; this.values = values; return this; }
  delete() { this.writable = true; this.action = 'delete'; return this; }
  upsert(values: unknown) { this.writable = true; this.action = 'upsert'; this.values = values; return this; }
  private async write() {
    if (this.action !== 'insert' && this.action !== 'upsert' && typeof this.match.id !== 'string') return unavailable();
    try {
      const response = await fetch(`/api/admin/content/${encodeURIComponent(this.table)}`, {
        method: 'POST',
        credentials: 'same-origin',
        redirect: 'manual',
        headers: { 'Content-Type': 'application/json', 'X-KAEC-Admin': '1' },
        body: JSON.stringify({ action: this.action, values: this.values, match: { id: this.match.id } }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) return { data: null, count: null, error: { message: body.error || '관리자 로그인이 필요합니다.', code: String(response.status) } };
      markStale(this.table);
      const rows = (body.data ?? []) as Row[];
      return { data: this.mode === 'many' ? rows : rows[0] ?? null, error: null, count: rows.length };
    } catch {
      return { data: null, count: null, error: { message: '저장하지 못했습니다. 인터넷 연결을 확인해 주세요.' } };
    }
  }
  private async run() {
    if (this.writable) return this.write();
    try {
      if (!cache.has(this.table)) {
        const since = staleSince(this.table);
        const fresh = Date.now() - since < 180_000 ? `?v=${since}` : '';
        const request = fetch(`/api/content/${encodeURIComponent(this.table)}${fresh}`).then(async response => {
          if (!response.ok) throw new Error('콘텐츠를 불러오지 못했습니다.');
          return response.json() as Promise<Row[]>;
        }).catch(error => { cache.delete(this.table); throw error; });
        cache.set(this.table, request);
      }
      let rows = (await cache.get(this.table)!).filter(r => this.filters.every(f => f(r)));
      const count = rows.length;
      rows = [...rows].sort((a, b) => {
        for (const order of this.orders) {
          const av = a[order.column], bv = b[order.column];
          const compare = av == null ? (bv == null ? 0 : 1) : bv == null ? -1 : av < bv ? -1 : av > bv ? 1 : 0;
          if (compare) return order.ascending ? compare : -compare;
        }
        return 0;
      }).slice(0, this.max);
      if (this.columns !== '*') rows = rows.map(r => Object.fromEntries(this.columns.split(',').map(c => [c.trim(), r[c.trim()]])));
      if (this.mode === 'single' && rows.length !== 1) return { ...unavailable(), error: { code: 'PGRST116', message: '콘텐츠가 없습니다.' } };
      if (this.mode === 'maybe' && rows.length > 1) return unavailable();
      return { data: this.head ? null : this.mode === 'many' ? rows : rows[0] ?? null, error: null, count };
    } catch (error) {
      return { data: null, count: null, error: { message: error instanceof Error ? error.message : '콘텐츠 오류' } };
    }
  }
  then<TResult1 = any, TResult2 = never>(resolve?: ((value: any) => TResult1 | PromiseLike<TResult1>) | null, reject?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null) {
    return this.run().then(resolve, reject);
  }
}
const mediaUrl = (bucket: string, path: string) => `/api/media/${bucket}/${path.replace(/^\/+/, '')}`;
/**
 * Photos are stored in the free D1 database, so they are shrunk in the browser first:
 * longest side 1600px, JPEG ~85%. GIFs and already-small images are sent as they are.
 */
async function shrinkImage(file: Blob): Promise<Blob> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 900_000) { bitmap.close(); return file; }
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    return blob && (scale < 1 || blob.size < file.size) ? blob : file;
  } catch {
    return file;
  }
}
/** Supabase-style storage calls used by the admin screens, backed by D1 via /api/admin/upload. */
const storage = {
  from: (bucket: string) => ({
    async upload(path: string, file: Blob) {
      const form = new FormData();
      form.append('bucket', bucket);
      form.append('path', path);
      const small = await shrinkImage(file);
      form.append('file', small, 'photo');
      try {
        const response = await fetch('/api/admin/upload', { method: 'POST', credentials: 'same-origin', redirect: 'manual', headers: { 'X-KAEC-Admin': '1' }, body: form });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) return { data: null, error: { message: body.error || '관리자 로그인이 필요합니다.' } };
        return { data: { path: String(body.key ?? '').replace(`${bucket}/`, '') }, error: null };
      } catch {
        return { data: null, error: { message: '사진을 올리지 못했습니다. 인터넷 연결을 확인해 주세요.' } };
      }
    },
    getPublicUrl: (path: string) => ({ data: { publicUrl: mediaUrl(bucket, path) } }),
    async remove(paths: string[]) {
      try {
        for (const path of paths) {
          await fetch(`/api/admin/upload?key=${encodeURIComponent(`${bucket}/${path}`)}`, { method: 'DELETE', credentials: 'same-origin', headers: { 'X-KAEC-Admin': '1' } });
        }
        return { data: null, error: null };
      } catch {
        return { data: null, error: { message: '사진을 지우지 못했습니다.' } };
      }
    },
  }),
};
const channel = { on() { return this; }, subscribe() { return this; }, unsubscribe() {} };
export const publicClient = {
  from: (table: string) => new PublicQuery(table),
  rpc: async () => unavailable(),
  storage,
  functions: { invoke: async () => unavailable() },
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    signOut: async () => ({ error: null }),
  },
  channel: () => channel,
  removeChannel: async () => {},
};
