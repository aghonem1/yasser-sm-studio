# Audit helper (17 Dec 2026): python3 scripts/audit/analyze_metrics.py per|ab|tb|misc (run from the repo root)
import csv, statistics as st, sys
R = list(csv.DictReader(open('episodes/metrics_zernio.csv')))
def f(x):
    try: return float(x)
    except: return None
for r in R:
    for k in ['views','likes','comments','saves','shares','follows','avg_watch_s','skip_rate_pct','retention_3s_pct','age_days','length_s']:
        r[k] = f(r[k])
J = [r for r in R if r['age_days'] >= 2.0]
def med(xs):
    xs = [x for x in xs if x is not None]
    return round(st.median(xs), 1) if xs else None
def show(rows, keys):
    for r in rows:
        print('  ', r['code'], r['track'], r['published_utc'][:10], *[r[k] for k in keys])

mode = sys.argv[1]
if mode == 'per':
    for p in ['instagram','tiktok','facebook','youtube']:
        vids = [r for r in J if r['platform']==p and r['media_type']=='video' and r['published_utc']>='2026-11-26']
        m = med([r['views'] for r in vids])
        print(p, 'judged videos since 26 Nov', len(vids), 'median views', m)
        new = [r for r in R if r['platform']==p and r['published_utc']>='2026-12-12']
        new.sort(key=lambda r:r['published_utc'])
        for r in new:
            print('  ', r['code'], r['track'], r['published_utc'][5:16], 'age', r['age_days'], 'v', r['views'], 'x', round(r['views']/m,1) if m else '', 'skip', r['skip_rate_pct'], 'r3', r['retention_3s_pct'], 'aw', r['avg_watch_s'], 'sh', r['shares'], 'sv', r['saves'], 'fol', r['follows'], 'len', r['length_s'])
if mode == 'ab':
    # both tracks running 26 Nov - 15 Dec; judged posts
    def grp(p, t, lo=None, hi=None):
        rs = [r for r in J if r['platform']==p and r['track']==t and r['published_utc']>='2026-11-26']
        return rs
    def n_of(code):
        return int(code.replace('ep','').replace('b','').replace('s',''))
    for p in ['instagram','tiktok','facebook','youtube']:
        for t in ['A','B']:
            rs = sorted(grp(p,t), key=lambda r:r['published_utc'])
            last5 = rs[-5:]
            def stats(rs):
                v = sum(r['views'] for r in rs) or 1
                sh = sum(r['shares'] or 0 for r in rs); sv = sum(r['saves'] or 0 for r in rs)
                fo = sum(r['follows'] or 0 for r in rs)
                return dict(n=len(rs), views=med([r['views'] for r in rs]), skip=med([r['skip_rate_pct'] for r in rs]),
                            r3=med([r['retention_3s_pct'] for r in rs]), aw=med([r['avg_watch_s'] for r in rs]),
                            sh_pct=round(100*sh/v,2), shsv_pct=round(100*(sh+sv)/v,2), fol=fo, fpk=round(1000*fo/v,2), totv=int(v))
            print(p, t, 'ALL', stats(rs), '| codes', rs[0]['code'] if rs else '', '-', rs[-1]['code'] if rs else '')
            print(p, t, 'LAST5', stats(last5), [r['code'] for r in last5])
if mode == 'tb':
    # IG top vs bottom third, judged videos since 26 Nov
    vids = sorted([r for r in J if r['platform']=='instagram' and r['media_type']=='video' and r['published_utc']>='2026-11-26'], key=lambda r:-r['views'])
    n = len(vids); k = n//3
    for name, g in [('top', vids[:k]), ('mid', vids[k:n-k]), ('bottom', vids[n-k:])]:
        print(name, len(g), 'views', med([r['views'] for r in g]), 'skip', med([r['skip_rate_pct'] for r in g]), 'aw', med([r['avg_watch_s'] for r in g]), 'len', med([r['length_s'] for r in g]))
        print('   ', ', '.join(f"{r['code']}({int(r['views'])})" for r in g))
    # spearman skip vs views
    xs = [(r['skip_rate_pct'], r['views']) for r in vids if r['skip_rate_pct']]
    def rank(a):
        s = sorted(range(len(a)), key=lambda i:a[i]); rk=[0]*len(a)
        for j,i in enumerate(s): rk[i]=j
        return rk
    a=rank([x[0] for x in xs]); b=rank([x[1] for x in xs]); m=len(xs)
    d=sum((a[i]-b[i])**2 for i in range(m)); print('spearman skip~views', round(1-6*d/(m*(m*m-1)),2), 'n', m)
    lo = [r['views'] for r in vids if r['skip_rate_pct'] and r['skip_rate_pct']<60]
    print('under60', len(lo), med(lo), [r['code'] for r in vids if r['skip_rate_pct'] and r['skip_rate_pct']<60])
    # shares per view correlation with views
if mode == 'misc':
    # TikTok carousels vs videos since 2 Dec; FB carousels; YouTube short vs main
    for p in ['tiktok','facebook','instagram']:
        car = [r for r in J if r['platform']==p and r['track']=='carousel' and r['published_utc']>='2026-12-02']
        vid = [r for r in J if r['platform']==p and r['media_type']=='video' and r['published_utc']>='2026-12-02']
        cv = sum(r['views'] for r in car) or 1; vv = sum(r['views'] for r in vid) or 1
        print(p, 'carousels', len(car), 'med', med([r['views'] for r in car]), 'zero', sum(1 for r in car if r['views']==0), 'fol', sum(r['follows'] or 0 for r in car), round(1000*sum(r['follows'] or 0 for r in car)/cv,2),
              '| videos', len(vid), 'med', med([r['views'] for r in vid]), 'fol', sum(r['follows'] or 0 for r in vid), round(1000*sum(r['follows'] or 0 for r in vid)/vv,2))
    yt = {r['code']: r for r in J if r['platform']=='youtube'}
    wins=[]
    for c, r in yt.items():
        if r['track']=='A-short':
            m = yt.get(c[:-1])
            if m: wins.append((c, int(r['views']), int(m['views'])))
    print('YT short vs main', sorted(wins), 'short wins', sum(1 for w in wins if w[1]>w[2]), 'of', len(wins))
    for p in ['instagram','tiktok','facebook','youtube']:
        rs = [r for r in R if r['platform']==p and r['track'] in ('quiz','list','teaser','fx','other')]
        for r in sorted(rs, key=lambda r:r['published_utc'])[-8:]:
            print('  ', p, r['code'], r['track'], r['published_utc'][5:10], r['age_days'], r['views'], r['skip_rate_pct'], r['retention_3s_pct'], r['shares'], r['follows'])
