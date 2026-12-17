# Audit helper (17 Dec 2026): rebuilds episodes/metrics_zernio.csv from Zernio JSONL dumps (one row per post per platform).
import csv, json, datetime as dt

REPO = ''  # run from the repo root
import os
RAW = os.environ.get('AUDIT_RAW', '/tmp/audit_raw/')  # instagram/facebook/tiktok/youtube.jsonl + ret3.jsonl
NOW = dt.datetime.now(dt.timezone.utc)

old = list(csv.DictReader(open(REPO + 'episodes/metrics_zernio.csv')))
old_by_pid = {r['post_id']: r for r in old}
old_by_z = {r['zernio_post_id']: r for r in old}

log = json.load(open(REPO + 'episodes/log.json'))['episodes']
late = {}  # late_post_id -> (code, track, entry)
for e in log:
    tr = e.get('track')
    n = e.get('n')
    if e.get('id'):
        code = e['id']
    elif isinstance(n, int):
        code = 'ep%02d' % n
        tr = tr or 'A'
    else:
        continue
    if tr is None and code.startswith('ep'):
        tr = 'A'
    for k in ('zernio_post_id', 'zernio_post_id_tt_yt'):
        if e.get(k):
            late[e[k]] = (code, tr, e)
    for k, v in (e.get('zernio_post_ids') or {}).items():
        if k.startswith('episode'):
            late[v] = (code, tr, e)
        else:
            late[v] = (code + 's', 'A-short', e)

# posts not in the log (found by hand this audit)
MANUAL = {
    '6b214607673ff2561bd548eb': ('fx4', 'fx', 'format test week: complete set, nine sentences of prayer (claude/ig-growth-sprint.md)'),
    '6b21460905ceea02d5e9b46d': ('fx6', 'fx', 'format test week: seerah, Zayd'),
}

ret = {}
for l in open(RAW + 'ret3.jsonl'):
    r = json.loads(l)
    if r.get('r3') is not None:
        ret[r['platform_post_id']] = round(r['r3'] * 100, 1)

cols = ['captured', 'platform', 'post_id', 'url', 'code', 'track', 'title', 'published_utc', 'media_type',
        'length_s', 'hook', 'hook_type', 'test', 'music', 'views', 'reach', 'likes', 'comments', 'saves',
        'shares', 'follows', 'avg_watch_s', 'skip_rate_pct', 'completion_raw', 'replays', 'retention_3s_pct',
        'age_days', 'zernio_post_id', 'late_post_id']
out = []
unmatched = []
for p in ['instagram', 'facebook', 'tiktok', 'youtube']:
    for l in open(RAW + p + '.jsonl'):
        r = json.loads(l)
        pid = r['platform_post_id'] or ''
        o = old_by_pid.get(pid) or old_by_z.get(r['zernio_id'])
        code = track = title = hook = hook_type = test = music = ''
        if o:
            code, track, title, hook, hook_type, test, music = (o[k] for k in
                ['code', 'track', 'title', 'hook', 'hook_type', 'test', 'music'])
        lp = r.get('late_post_id')
        if lp in late and not code:
            code, track, e = late[lp]
            title = e.get('word') or e.get('title') or ''
            hook = e.get('hook') or ''
            hook_type = (e.get('hook_type') or '')[:120]
            t = e.get('test') or ''
            test = t if len(t) < 40 else t[:40]
            music = e.get('music') or ''
        if lp in MANUAL and not code:
            code, track, title = MANUAL[lp]
        if not code:
            mt = r['media_type']
            fl = (r.get('first_line') or '')
            if 'yasserfares.com/khadijah' in fl or 'live hour' in fl or 'Khadijah' in fl or 'Hira' in fl or 'Two people knew him' in fl:
                code, track = 'teaser', 'teaser'
            elif mt == 'carousel' or (p == 'youtube' and r['published_utc'][11:13] == '08'):
                code, track = 'car-' + r['published_utc'][5:10], ('carousel' if mt == 'carousel' else 'slideshow')
            else:
                code, track = 'other', 'other'
            unmatched.append((p, r['published_utc'][:16], code, track, fl[:50]))
        views = r['views']
        dur = r.get('duration_s')
        aw = r.get('avg_watch_ms') or 0
        skip = r.get('skip_rate') or 0
        r3 = ''
        if p == 'instagram' and skip:
            r3 = round(100 - skip, 1)
        elif pid in ret:
            r3 = ret[pid]
        elif o and o.get('retention_3s_pct'):
            r3 = o['retention_3s_pct']
        pub = dt.datetime.fromisoformat(r['published_utc'].replace('Z', '+00:00'))
        out.append({
            'captured': '2026-12-17', 'platform': p, 'post_id': pid, 'url': r['url'], 'code': code, 'track': track,
            'title': title, 'published_utc': r['published_utc'][:19] + 'Z', 'media_type': r['media_type'],
            'length_s': dur if dur else '', 'hook': hook, 'hook_type': hook_type, 'test': test, 'music': music,
            'views': views, 'reach': r.get('reach'), 'likes': r.get('likes'), 'comments': r.get('comments'),
            'saves': r.get('saves'), 'shares': r.get('shares'),
            'follows': '' if r.get('follows') is None else r['follows'],
            'avg_watch_s': round(aw / 1000, 1) if aw else '', 'skip_rate_pct': skip if skip else '',
            'completion_raw': r.get('completion_rate') or '', 'replays': r.get('replays') or 0,
            'retention_3s_pct': r3, 'age_days': round((NOW - pub).total_seconds() / 86400, 1),
            'zernio_post_id': r['zernio_id'], 'late_post_id': lp or ''})

out.sort(key=lambda x: (x['platform'], x['published_utc']))
with open(REPO + 'episodes/metrics_zernio.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=cols)
    w.writeheader()
    w.writerows(out)
print(len(out), 'rows')
for u in unmatched:
    print('UNMATCHED', u)
