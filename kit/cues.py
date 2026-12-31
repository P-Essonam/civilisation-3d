from mixing import *
put(mu,'tension',0,-25,T,0,.3,.8)
put(fx,'space',0,-28,s('geniuses'),10,.2,.4)
put(fx,'fire',s('geniuses')-.1,-29,w('crowd','except')-s('geniuses'),4,.2,.3)
put(fx,'pop',s('geniuses')+.35,-15);put(fx,'pop',s('crowd')+.35,-15)
put(fx,'crowd',s('crowd'),-27,w('crowd','except')-s('crowd')-.1,1,.3,.1)   # clean silence before the punchline
mix()
