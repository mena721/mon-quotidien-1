# les autres lumières, montagne et sapins, deux à la fois
printf '%s\n' "m midi" "m soir" "s midi" "s soir" "m matin" "m gouter" "s matin" "s gouter" "m aube" "m veille" "s aube" "s veille" | xargs -P 2 -L 1 sh -c 'QW=92 bl/bin/python couches9.py $0 $1 > l9_$0_$1 2>&1'
echo fini > fin9/ok
