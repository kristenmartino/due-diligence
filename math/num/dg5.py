"""DG-5 numbers, written separately from dg5.js. Times are real clock times; hours are differences between them."""
from datetime import datetime, timedelta


def values():
    start = datetime(2026, 3, 2, 9, 0)   # a Monday, 09:00: Kestrel's first alert
    t = {
        'h0': start,
        'hRevoke': datetime(2026, 3, 3, 15, 0),      # Tuesday afternoon
        'hNotice': datetime(2026, 3, 4, 15, 0),      # Wednesday afternoon
        'hConfirm': datetime(2026, 3, 5, 11, 0),     # Thursday late morning
        'hNow': datetime(2026, 3, 6, 13, 0),         # Friday early afternoon
        'hForensics': datetime(2026, 3, 9, 17, 0),   # next Monday evening
    }
    hrs = lambda d: int(d.total_seconds() // 3600)
    v = {k: hrs(d - start) for k, d in t.items()}
    v['authHours'], v['contractHours'] = 72, 24
    clock = timedelta(hours=v['authHours'])
    deadline, memo_deadline = t['hNotice'] + clock, t['hConfirm'] + clock
    v['hDeadline'], v['hMemoDeadline'] = hrs(deadline - start), hrs(memo_deadline - start)
    v['left'] = hrs(deadline - t['hNow'])
    v['memoLeft'] = hrs(memo_deadline - t['hNow'])
    v['memoGap'] = hrs(memo_deadline - deadline)
    v['forensicsLate'] = hrs(t['hForensics'] - deadline)
    v['procLate'] = hrs(t['hNotice'] - (start + timedelta(hours=v['contractHours'])))
    places = {'ie': ('eu', 1100), 'nl': ('eu', 650), 'de': ('eu', 450), 'fl': ('us', 1800), 'tx': ('us', 2400), 'other': ('us', 1000)}
    for k, (_, n) in places.items():
        v[k] = n
    v['eu'] = sum(n for r, n in places.values() if r == 'eu')
    v['us'] = sum(n for r, n in places.values() if r == 'us')
    v['total'] = sum(n for _, n in places.values())
    v['medEu'], v['medUs'] = 250, 650
    v['med'] = v['medEu'] + v['medUs']
    v['memoTotal'] = v['total'] + v['med']     # the memo's double count
    v.update(flDept=500, flCra=1000, flDays=30, flExt=15, txAg=250, txAgDays=30, txDays=60, noticePer=4, monitorPer=10)
    v['notice'] = v['noticePer'] * v['total']
    v['monitor'] = v['monitorPer'] * v['total']
    v['cost'] = (v['noticePer'] + v['monitorPer']) * v['total']
    v['memoCost'] = v['cost'] + (v['noticePer'] + v['monitorPer']) * v['med']
    v['memoOver'] = v['memoCost'] - v['cost']
    return v
