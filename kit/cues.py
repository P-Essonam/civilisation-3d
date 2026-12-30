from mixage import *
put(mu,'tension',0,-25,T,0,.3,.8)
put(fx,'espace',0,-28,s('genies'),10,.2,.4)
put(fx,'feu',s('genies')-.1,-29,w('foule','sauf')-s('genies'),4,.2,.3)
put(fx,'pop',s('genies')+.35,-15);put(fx,'pop',s('foule')+.35,-15)
put(fx,'foule',s('foule'),-27,w('foule','sauf')-s('foule')-.1,1,.3,.1)   # silence net avant la chute
mixer()
