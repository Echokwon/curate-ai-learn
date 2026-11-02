type Row = Record<string, any>;
const unavailable = () => ({ data: null, error: { message: '페이지 준비중입니다.', code: 'PREPARING' }, count: null });
const cache = new Map<string, Promise<Row[]>>();
class PublicQuery implements PromiseLike<any> {
  private filters: ((row: Row) => boolean)[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private columns = '*';
  private head = false;
  private max = Infinity;
  private mode = 'many';
  private writable = false;
  constructor(private table: string) {}
  select(columns = '*', options: { head?: boolean } = {}) { this.columns = columns; this.head = !!options.head; return this; }
  eq(column: string, value: unknown) { this.filters.push(r => r[column] === value); return this; }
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
  insert() { this.writable = true; return this; }
  update() { this.writable = true; return this; }
  delete() { this.writable = true; return this; }
  upsert() { this.writable = true; return this; }
  private async run() {
    if (this.writable) return unavailable();
    try {
      if (!cache.has(this.table)) {
        const request = fetch(`/api/content/${encodeURIComponent(this.table)}`).then(async response => {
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
const channel = { on() { return this; }, subscribe() { return this; }, unsubscribe() {} };
export const publicClient = {
  from: (table: string) => new PublicQuery(table),
  rpc: async () => unavailable(),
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
