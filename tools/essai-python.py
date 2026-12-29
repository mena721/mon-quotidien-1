#!/usr/bin/env python3
"""Exécute chaque solution Python de l'appli (d/tp6.js, d/defis.js) contre ses vérifications, dans le vrai Python de l'appli (Pyodide), sans internet.
  python3 tools/essai-python.py [sigma|mirage]    demande Node et Playwright"""
import http.server, pathlib, subprocess, sys, threading, functools
R = pathlib.Path(__file__).resolve().parent.parent; v = sys.argv[1] if len(sys.argv) > 1 else 'sigma'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=s.serve_forever, daemon=True).start()
sys.exit(subprocess.run(['node', str(R / 'tools/essai-python.js'), f'http://localhost:{s.server_port}/revisions/{v}/']).returncode)
