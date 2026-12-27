// A trefoil sampled along its moving normal frame. No model or library download.
{
  const canvas = document.querySelector('#knot')
  const ctx = canvas.getContext('2d')
  const button = document.querySelector('#motion')
  const {sin, cos, PI, hypot} = Math
  const slices = canvas.clientWidth < 450 ? 476 : 824
  const data = new Float32Array(slices * 132 * 10)
  const unit = v => v.map(x => x / hypot(...v))
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x]
  const path = t => [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.15*sin(3*t)]
  const colors = [[25,37,155],[53,65,245],[48,121,254],[85,202,248],[121,111,254],[64,51,221],[160,105,239],[255,131,95],[255,188,116],[90,74,243],[25,37,155]]
  let seed = 7
  const random = () => (seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<slices;i++){
    const t=i*2*PI/slices
    const p=path(t), next=path(t+.0001)
    const tangent=unit(next.map((v,k)=>v-p[k]))
    const normal=unit(cross(tangent,[0,0,1]))
    const binormal=cross(tangent,normal)
    for(let j=0;j<132;j++){
      const a=(j+.14*random())*PI/66+2*t+.4*sin(5*t)
      const dust=random()<.033
      const radius=.75+.072*sin(6*a-14*t)+.045*cos(3*a+3*t)+
        (dust ? random()**3*.64 : .022*random())
      const u=(10+10*i/slices+.65*sin(a-t*2)+.36*cos(2*a))%10
      const first=colors[Math.floor(u)], nextColor=colors[Math.floor(u)+1]
      const offset=(i*132+j)*10, ca=cos(a), sa=sin(a)
      for(let k=0;k<3;k++){
        const n=normal[k]*ca+binormal[k]*sa
        data[offset+k]=p[k]+radius*n
        data[offset+k+3]=n
        data[offset+k+6]=first[k]+(nextColor[k]-first[k])*(u%1)
      }
      data[offset+9]=dust?.3:.72+.28*random()
    }
  }
  let image,depth,seconds=0,visible=false,frame,last=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=reduced.matches
  // One position per sample per surface. Shared indices keep trajectories continuous.
  const shell=new Float32Array(data.length/10*3)
  const torus=new Float32Array(shell.length)
  const knot=new Float32Array(shell.length)
  const mobius=new Float32Array(shell.length)
  const klein=new Float32Array(shell.length)
  const initials=new Float32Array(shell.length)
  const scattered=new Float32Array(shell.length)
  for(let k=0;k<shell.length;k+=3){
    const i=k/3*10
    knot[k]=data[i]
    knot[k+1]=data[i+1]
    knot[k+2]=data[i+2]
    const t=2*PI*k/shell.length
    const phi=2*PI*(k/3%132)/132+3*t
    const tube=.86+.13*cos(5*phi-8*t)
    const major=2.55+tube*cos(phi)
    torus[k]=major*cos(t)
    torus[k+1]=major*sin(t)
    torus[k+2]=tube*sin(phi)+.77*sin(3*t)
    const latitude=(k/3%132+.5)/66-1
    const longitude=2*PI*k/shell.length+2*latitude
    const radius=3.22+.19*sin(9*longitude+latitude*7)+.14*(random()-.5)
    const ring=radius*Math.sqrt(1-latitude*latitude)
    shell[k]=ring*cos(longitude)
    shell[k+1]=ring*sin(longitude)
    shell[k+2]=radius*latitude

    const width=latitude*1.29
    const band=2.42+width*cos(t*.5)
    mobius[k]=band*cos(t)
    mobius[k+1]=band*sin(t)
    mobius[k+2]=width*sin(t*.5)+.64*sin(2*t)

    // Figure-eight immersion of a Klein bottle.
    const v=latitude*PI
    const neck=2.13+cos(t/2)*sin(v)-sin(t/2)*sin(2*v)
    klein[k]=neck*cos(t)
    klein[k+1]=neck*sin(t)
    klein[k+2]=1.48*(sin(t/2)*sin(v)+cos(t/2)*sin(2*v))

    // Q and Y are extruded strokes, independent of installed fonts.
    const u=t/(2*PI), stroke=latitude*.39
    let x,y
    if(u<.5){
      x=-1.82+(1.48+stroke)*cos(2*t)
      y=(1.67+stroke)*sin(2*t)
    }else if(u<.58){
      x=-1.73+20*(u-.5)+stroke*.66
      y=.51+21*(u-.5)-stroke*.66
    }else if(u<.86){
      const branch=(u-.72)/.14
      x=1.98+1.46*branch+stroke
      y=.31-2.23*Math.abs(branch)
    }else{
      x=1.98+stroke
      y=.19+12.1*(u-.86)
    }
    const jitter=random()<.09?.36:.045
    initials[k]=x+jitter*(random()-.5)
    initials[k+1]=y+jitter*(random()-.5)
    initials[k+2]=(random()-.5)*.6
    for(let j=0;j<3;j++)scattered[k+j]=knot[k+j]+(random()-.5)*4
  }
  const forms=[knot,shell,mobius,torus,klein,initials]
  const intro=!paused
  // Hold each form for 2.6 seconds, then ease into the next over 3 seconds.
  function draw(){
    if(!image)return
    const w=image.width,h=image.height, pixels=image.data
    pixels.fill(0)
    depth.fill(-Infinity)
    const step=Math.floor(seconds/5.6)
    const opening=intro&&seconds<1.25
    const from=opening?scattered:forms[step%forms.length]
    const to=opening?knot:forms[(step+1)%forms.length]
    const progress=Math.max(0,(seconds%5.6-2.6)/3)
    const blend=opening?1-(1-seconds/1.25)**3:progress**3*(10-15*progress+6*progress**2)
    const logo=from===initials?1-blend:to===initials?blend:0
    const view=(-.17+.32*sin(seconds*.48))*(1-logo)
    const tilt=.22+.36*sin(seconds*.57)+.35*(from===mobius?1-blend:to===mobius?blend:0)
    const angle=(seconds-29.3)*2*PI/(forms.length*5.6)
    const roll=angle-logo*Math.atan2(sin(angle),cos(angle))
    const c=cos(view),s=sin(view),a=cos(tilt),b=sin(tilt),r=cos(roll),q=sin(roll)
    const dark=document.documentElement.classList.contains('dark')
    const size=Math.min(w/8.1,h/8.42)
    const opacity=255*(opening ? .25+.75*blend : 1)
    for(let i=0,k3=0;i<data.length;i+=10,k3+=3){
      const mix=blend+.65*blend*(1-blend)*data[i+5]
      const X=from[k3]+mix*(to[k3]-from[k3])
      const Y=from[k3+1]+mix*(to[k3+1]-from[k3+1])
      const Z=from[k3+2]+mix*(to[k3+2]-from[k3+2])
      const x=c*X+s*Z,z=c*Z-s*X,y=a*Y-b*z,d=b*Y+a*z
      const scale=size*(1+d*.035)
      const px=Math.floor(w*.5+(r*x-q*y)*scale)
      const py=Math.floor(h*.5+(q*x+r*y)*scale)
      if(px<0||py<0||px>=w-2||py>=h-2) continue
      const nx=data[i+3],ny=data[i+4],nz=data[i+5]
      const light=.8+.23*(c*nz-s*nx)-.19*ny-.08*nx+.06*d-.038*y
      const shine=Math.max(0,light-1.02)*255+(dark?38:0)
      const red=data[i+6]*light+shine,green=data[i+7]*light+shine,blue=data[i+8]*light+shine
      const alpha=data[i+9]*opacity
      const offset=py*w+px
      for(let k=0;k<4;k++){
        const index=offset+(k&1)+(k>1?w:0)
        if(d<=depth[index]) continue
        depth[index]=d
        const idx=index*4
        pixels[idx]=red
        pixels[idx+1]=green
        pixels[idx+2]=blue
        pixels[idx+3]=alpha
      }
    }
    ctx.putImageData(image,0,0)
  }
  // Reserve the higher frame rate for transitions between surfaces.
  function animate(now){
    const interval=seconds<1.25||seconds%5.6>=2.6 ? 30 : 47
    if(now-last>=interval){
      seconds+=Math.min(100,now-last)/1000
      last=now
      draw()
    }
    frame=requestAnimationFrame(animate)
  }
  function refresh(){
    cancelAnimationFrame(frame)
    last=performance.now()
    if(!visible||document.hidden)return
    draw()
    if(!paused)frame=requestAnimationFrame(animate)
  }
  document.addEventListener('visibilitychange',refresh)
  new ResizeObserver(()=>{
    const ratio=Math.min(1.8,920/canvas.clientWidth)
    canvas.width=canvas.clientWidth*ratio
    canvas.height=canvas.clientHeight*ratio
    image=ctx.createImageData(canvas.width,canvas.height)
    depth=new Float32Array(canvas.width*canvas.height)
    refresh()
  }).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas)
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  function updateButton(){
    button.setAttribute('aria-label',paused?'Play animation':'Pause animation')
    button.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14m8-14v14"/></svg>'
  }
  button.onclick=()=>{paused=!paused;updateButton();refresh()}
  updateButton()
}
