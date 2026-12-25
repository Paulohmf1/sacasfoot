import sys;sys.path[:0]=['/tmp/lrt','/tmp/cv4']
import numpy as np,cv2
from PIL import Image
from ai_edge_litert.interpreter import Interpreter
I=Interpreter('/tmp/mp/m/mediapipe/modules/selfie_segmentation/selfie_segmentation.tflite');I.allocate_tensors();A=I.get_input_details()[0];B=I.get_output_details()[0]
def mask(rgb):
  x=cv2.resize(rgb,(256,256),interpolation=cv2.INTER_AREA).astype(np.float32)[None]/255
  I.set_tensor(A['index'],x);I.invoke();m=I.get_tensor(B['index'])[0]
  m=m[:,:,-1];return cv2.resize(m,(rgb.shape[1],rgb.shape[0]),interpolation=cv2.INTER_CUBIC)
def cut(im):
  '''recorte da pessoa: modelo + ajuste fino pela cor'''
  rgb=np.array(im.convert('RGB'));k=520/max(rgb.shape[:2]);sm=cv2.resize(rgb,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) if k<1 else rgb
  m=mask(sm);g=np.where(m>.93,cv2.GC_FGD,np.where(m>.5,cv2.GC_PR_FGD,np.where(m>.08,cv2.GC_PR_BGD,cv2.GC_BGD))).astype(np.uint8)
  if (g==1).sum()>200 and (g==0).sum()>200:
    cv2.grabCut(cv2.cvtColor(sm,cv2.COLOR_RGB2BGR),g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK);f=((g==1)|(g==3)).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(f);f=(l==(1+s[1:,4].argmax())).astype(np.uint8) if n>1 else f
    f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));al=cv2.GaussianBlur(f.astype(np.float32),(0,0),1.1)
  else:al=np.clip((m-.35)/.4,0,1)
  al=cv2.resize(al,(rgb.shape[1],rgb.shape[0]),interpolation=cv2.INTER_CUBIC);o=np.dstack([rgb,(np.clip(al,0,1)*255).astype(np.uint8)]);return Image.fromarray(o)
FI=Interpreter('/tmp/mp/m/mediapipe/modules/face_detection/face_detection_full_range_sparse.tflite');FI.allocate_tensors();FA=FI.get_input_details()[0];FB=FI.get_output_details()
def faces(im):
  '''caixas (cx,cy,lado,score) em pixels; quadro inteiro + recortes centrais'''
  rgb=np.array(im.convert('RGB'));H,W=rgb.shape[:2];R=[]
  def run(x0,y0,s):
    pad=np.zeros((s,s,3),np.uint8);p=rgb[max(0,y0):y0+s,max(0,x0):x0+s];pad[max(0,-y0):max(0,-y0)+p.shape[0],max(0,-x0):max(0,-x0)+p.shape[1]]=p
    x=cv2.resize(pad,(192,192),interpolation=cv2.INTER_AREA).astype(np.float32)[None]/127.5-1
    FI.set_tensor(FA['index'],x);FI.invoke();o=[FI.get_tensor(b['index'])[0] for b in FB];r,c=(o[0],o[1]) if o[0].shape[-1]==16 else (o[1],o[0]);c=1/(1+np.exp(-np.clip(c[:,0],-50,50)))
    for i in np.where(c>.45)[0]:
      ax,ay=(i%48+.5)/48,(i//48+.5)/48;R.append((x0+(ax+r[i,0]/192)*s,y0+(ay+r[i,1]/192)*s,max(r[i,2],r[i,3])/192*s,float(c[i])))
  S=max(H,W);run((W-S)//2,(H-S)//2,S);m=min(H,W)
  for f in (0,.5,1):run(int((W-m)*f),int((H-m)*f),m)
  return sorted(R,key=lambda r:-r[3]*r[2])
