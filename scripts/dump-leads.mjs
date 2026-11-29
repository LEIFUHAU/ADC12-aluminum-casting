import fs from 'node:fs';
import path from 'node:path';

const env = {};
fs.readFileSync(path.join(process.cwd(), '.env.local'), 'utf8')
  .split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) return;
    env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  });

const url = Object.entries(env).find(([, v]) => /https:\/\/[a-z0-9]+\.supabase\.co/.test(v))?.[1];
const serviceKey = Object.entries(env).find(([k, v]) => /SERVICE/i.test(k) && v && v.length > 40)?.[1];
if (!url || !serviceKey) { console.error('未识别 Supabase URL / SERVICE 密钥；现有键名：', Object.keys(env)); process.exit(1); }

const rest = url.replace(/\/+$/, '') + '/rest/v1/leads?select=*&order=created_at.asc';
const res = await fetch(rest, { headers: { apikey: serviceKey, Authorization: 'Bearer ' + serviceKey } });
if (!res.ok) { console.error('查询失败 HTTP', res.status, await res.text()); process.exit(1); }
const data = await res.json();

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const out = path.join(process.cwd(), 'backups', 'leads-' + stamp + '.json');
fs.writeFileSync(out, JSON.stringify(data, null, 2), 'utf8');

console.log('✅ 备份已保存: ' + out);
console.log('总条数: ' + data.length);
console.log('--- 逐条预览（序号 | id前8 | 姓名 | 邮箱 | 公司 | 状态 | 来源 | 时间）---');
data.forEach((r, i) => {
  console.log('#' + (i+1) + ' id=' + (r.id||'').slice(0,8) + ' | ' + (r.name||'(无)') + ' | ' + (r.email||'(无)') + ' | ' + (r.company||'(无)') + ' | ' + (r.status||'') + ' | src=' + (r.source||'(无)') + ' | ' + (r.created_at||'(无时间)'));
});
