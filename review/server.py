from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from threading import Lock
write_lock = Lock()
import os,json,sys,re
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
port=int(sys.argv[1]) if len(sys.argv)>1 else 41836
host=f'127.0.0.1:{port}'
db=Path('comments.json' if port==41836 else 'test.json')
def load():
    if db.exists():return json.loads(db.read_text())
    return dict(rev=0,versions=[dict(id='base',plan='base',name='Исходный план',notes=[],moves={})])
class Handler(BaseHTTPRequestHandler):
    timeout=8
    def log_message(self,*args):pass
    def send(self,data,typ='application/json',code=200):
        if not isinstance(data,bytes):data=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type',typ)
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        if self.headers.get('Host')!=host:return self.send_error(403)
        p=self.path.split('?')[0]
        if p=='/data':
            data=load()
            # Drawing updates are independent from user-edited furniture positions.
            data['assets']={f.name:str(f.stat().st_mtime_ns) for f in Path('plans').iterdir()
                            if f.suffix in ('.svg','.json') and f.is_file()}
            return self.send(data)
        if p=='/':return self.send(Path('index.html').read_bytes(),'text/html;charset=utf-8')
        if p=='/Inter.woff2':return self.send(Path(p[1:]).read_bytes(),'font/woff2')
        if re.fullmatch('/plans/[a-zA-Z0-9_-]+[.](svg|json)',p) and Path(p[1:]).is_file():
            return self.send(Path(p[1:]).read_bytes(),'image/svg+xml' if p.endswith('svg') else 'application/json')
        self.send_error(404)
    def do_POST(self):
        if self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.path!='/data' or self.headers.get('Content-Type')!='application/json':return self.send_error(403)
        n=int(self.headers.get('Content-Length',0))
        if not 0<n<4000000:return self.send_error(413)
        try:
            d=json.loads(self.rfile.read(n))
        except (ValueError,TypeError):return self.send_error(400)
        with write_lock:
            result = self.commit(d)
        if result is None:return self.send({},code=409)
        if result is False:return self.send_error(400)
        self.send({'rev':result})
    def commit(self,d):
        try:
            old=load()
            if old['rev']!=d['rev']:return None
            assert d['versions'][0]['id']=='base' and d['versions'][0]['moves']=={} and d['versions'][0]['plan']=='base'
            assert all(re.fullmatch('[a-zA-Z0-9_-]+',v['plan']) and isinstance(v['notes'],list) for v in d['versions'])
            d.pop('assets',None)
            d['rev']+=1
        except (ValueError,TypeError,KeyError,IndexError,AssertionError):return False
        temp=db.with_suffix('.tmp')
        temp.write_text(json.dumps(d,ensure_ascii=False,indent=2))
        if db.exists():db.with_suffix('.bak').write_bytes(db.read_bytes())
        temp.replace(db)
        return d['rev']
ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
