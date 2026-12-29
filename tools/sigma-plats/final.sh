cd /tmp/claude-0/s/258348494683/scratchpad/vis
for p in raclette koshari pates pizza paella mouloukhia lasagnes tortilla; do ../v3/bl/bin/python -W ignore plats.py $p f/ 0,1,2,3,4,5 48 1200 2>&1 | grep FAIT >> final.log; done; echo fini >> final.log
