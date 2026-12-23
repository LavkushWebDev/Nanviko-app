from PIL import Image, ImageDraw
im=Image.new('RGB',(1024,1024),'#7955D9')
d=ImageDraw.Draw(im)
def oval(x,y,w,h,color):
 d.ellipse((x-w,y-h,x+w,y+h),color)
for x,y in [(155,360),(840,247),(770,850),(210,784)]:
 d.polygon([(x,y-51),(x+14,y-14),(x+50,y),(x+14,y+14),(x,y+51),(x-14,y+14),(x-50,y),(x-14,y-14)],'#FFDE70')
for x in [369,655]:
 oval(x,325,119,215,'#FFF4DF')
 oval(x,335,68,152,'#FFABA9')
oval(512,582,337,273,'#FFF4DF')
for x in [388,636]:
 oval(x,544,38,51,'#302840')
 oval(x-9,526,12,15,'white')
 oval(512+(x-512)*1.63,624,51,28,'#FF989A')
oval(512,603,24,17,'#B64D60')
for x in [477,547]: d.arc((x-36,590,x+36,656),0,180,'#302840',11)
d.polygon([(366,247),(482,231),(528,119),(565,232),(684,253),(586,326),(601,437),(513,374),(411,427),(448,319)],'#FFB703')
im.resize((1024,1024)).save('assets/icon.png')
