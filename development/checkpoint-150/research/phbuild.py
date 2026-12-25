import json
keep,drop=json.load(open('/tmp/t/vet1.json'));E=json.load(open('/tmp/t/espn.json'));P=json.load(open('/tmp/t/o/players.json'))
import os
if os.path.exists('/tmp/t/keep3.json'):keep.update(json.load(open('/tmp/t/keep3.json')))
br={str(x[3]) for x in P if x[3]}
ok=[e for e,v in E.items() if v[0]==200 and '2026' in (v[1] or '') and e not in br]
json.dump({'url':keep,'drop':[d for d in dict.fromkeys(drop) if d not in keep],'espn':','.join(ok)},open('/home/claude/paulohmf1/w130/development/checkpoint-140/modules/photo140.json','w'),separators=(',',':'));print(len(keep),len(ok))
