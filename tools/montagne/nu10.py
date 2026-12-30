# nu10.py : les nuages de nu7 (mêmes formes), avec des volutes deux crans plus fines et un pas de calcul plus court
s=open('nu7.py').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,a;s=s.replace(a,b)
r("for i in range(5 if fin==1 else 2)","for i in range(8 if fin==1 else 4 if fin==3 else 2)")
r("a*=.60;l*=.47","a*=.66;l*=.48")
r("v+=.105-.40*(c/q)*","v+=.118-.46*(c/q)*")
r("return min(1.,max(0.,v)*9.)","return min(1.,max(0.,v)*15.)")
r("st0=max(9.,r*.0016)","st0=max(6.,r*.0010)")
r("1 if k<3 else 2)*q","3 if k<3 else 2)*q")
r("nn<4000","nn<7000")
exec(s)
