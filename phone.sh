# phone.sh <engine old|new> <root> <data dir> [book]: a phone that has opened the app twice, with every study chapter saved (and the whole book)
k=$1;r=$2;d=$3;rm -rf $d; curl -s "http://127.0.0.1:8601/__set?down=0&root=$r&delay=0&kbps=0&connect=0" >/dev/null
W='for(let i=0;i<900;i++){if((JSON.parse(localStorage.getItem("fb:warm")||"{}")).v===APP_VERSION)break;await new Promise(r=>setTimeout(r,250));}return "warm "+localStorage.getItem("fb:warm")'
timeout 250 ./kit.sh $k $d https://127.0.0.1:8600/ '.chlist .secrow' "$W" 2>/dev/null | grep -o '"after.*'
[ "$r" = live ] || [ "$r" = prev ] && timeout 250 ./kit.sh $k $d https://127.0.0.1:8600/ '.chlist .secrow' "$W" 2>/dev/null | grep -o '"after.*'
[ "$4" = book ] && timeout 550 ./kit.sh $k $d 'https://127.0.0.1:8600/#read' '#saveall' 'for(let i=0;i<100&&document.getElementById("saverow").style.visibility==="hidden";i++)await new Promise(r=>setTimeout(r,100));document.getElementById("saveall").click();for(let i=0;i<1800;i++){if(JSON.parse(localStorage.getItem("fb:booksaved")||"false")===true)break;await new Promise(r=>setTimeout(r,250));}return "booksaved "+localStorage.getItem("fb:booksaved")' 2>/dev/null | grep -o '"after.*'
find $d -path '*CacheStorage*' -type f | wc -l
