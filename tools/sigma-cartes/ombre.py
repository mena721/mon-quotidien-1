import sys,json,numpy as np
s=open('mont.py').read();k=sys.argv[1];sys.argv=[k,k,'2800'];a=s.index("@nb.njit(parallel=False");exec(s[:a]);exec(s[s.index("from scipy.ndimage import minimum_filter\n"):]);print('ombre refaite')
