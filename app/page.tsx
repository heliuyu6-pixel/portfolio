'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from './data/projects';

const codeLines = [
  'SYSTEM.load( curiosity );', 'grid: 12 / 22 / 07 / 03;', 'material.reflectivity = 0.82;',
  'signal.blue = #223cff;', 'if (hover) glyphs.scatter();', 'orbit.align({ center: true });',
  'type.move( friction * 0.07 );', 'background.freeze();', 'visual.output = feeling;',
  'HLY.archive.push( newWork );', 'noise.opacity = 0.035;', 'render( idea → form );',
];

const orbitCode = [
  'HLY.SYSTEM / CURIOSITY → VISUAL / RENDER(FEELING) / ',
  'GRID[12] / SIGNAL.BLUE / MATERIAL.82 / ARCHIVE.PUSH / ',
  'IF(HOVER){ GLYPHS.SCATTER(); } / ALIGN(CENTER) / ',
];

function ConcentricCodeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x:-1000, y:-1000, targetX:-1000, targetY:-1000, force:0, inside:false });
  const drawRef = useRef<(time?:number) => void>(() => undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    type RingSpec = { radius:number; fontSize:number; direction:1|-1; phrase:string; characters:number; angleStep:number; baseOffset:number; opacity:number };
    let animationFrame = 0;
    let previousPaint = 0;
    let cacheWidth = 0;
    let cacheHeight = 0;
    let cacheDpr = 0;
    let clockwiseLayer:HTMLCanvasElement | null = null;
    let counterLayer:HTMLCanvasElement | null = null;
    let rings:RingSpec[] = [];

    const rebuildLayers = (rect:DOMRect,dpr:number,width:number,height:number) => {
      cacheWidth = width;
      cacheHeight = height;
      cacheDpr = dpr;
      clockwiseLayer = document.createElement('canvas');
      counterLayer = document.createElement('canvas');
      clockwiseLayer.width = counterLayer.width = width;
      clockwiseLayer.height = counterLayer.height = height;
      const clockwiseContext = clockwiseLayer.getContext('2d');
      const counterContext = counterLayer.getContext('2d');
      if (!clockwiseContext || !counterContext) return;
      clockwiseContext.setTransform(dpr,0,0,dpr,0,0);
      counterContext.setTransform(dpr,0,0,dpr,0,0);

      const centerX = rect.width * .48;
      const centerY = rect.height * .51;
      const ringCount = rect.width < 560 ? 10 : 12;
      const innerRadius = 26;
      const outerRadius = Math.max(rect.width * .92,rect.height * .69);
      rings = [];

      for (let ring = 0; ring < ringCount; ring += 1) {
        const progress = ring / (ringCount - 1);
        const radius = innerRadius + (outerRadius - innerRadius) * progress;
        const fontSize = 6.2 + progress * 6.6;
        const direction:1|-1 = ring % 2 ? -1 : 1;
        const phrase = orbitCode[ring % orbitCode.length];
        const characters = Math.max(12,Math.floor((Math.PI * 2 * radius) / (fontSize * 1.22)));
        const angleStep = (Math.PI * 2) / characters;
        const baseOffset = ring * .29;
        const opacity = .56 + progress * .36;
        const targetContext = direction > 0 ? clockwiseContext : counterContext;

        targetContext.font = `600 ${fontSize}px monospace`;
        targetContext.textAlign = 'center';
        targetContext.textBaseline = 'middle';
        targetContext.fillStyle = `rgba(246,246,241,${opacity})`;
        for (let index = 0; index < characters; index += 1) {
          const angle = baseOffset + direction * index * angleStep;
          targetContext.save();
          targetContext.translate(centerX + Math.cos(angle) * radius,centerY + Math.sin(angle) * radius);
          targetContext.rotate(angle + (direction > 0 ? Math.PI/2 : -Math.PI/2));
          targetContext.fillText(phrase[index % phrase.length],0,0);
          targetContext.restore();
        }
        rings.push({ radius,fontSize,direction,phrase,characters,angleStep,baseOffset,opacity });
      }
    };

    const draw = (time = performance.now()) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (!clockwiseLayer || !counterLayer || cacheWidth !== width || cacheHeight !== height || cacheDpr !== dpr) rebuildLayers(rect,dpr,width,height);

      context.setTransform(dpr,0,0,dpr,0,0);
      context.clearRect(0,0,rect.width,rect.height);
      context.fillStyle = '#17181b';
      context.fillRect(0,0,rect.width,rect.height);

      const centerX = rect.width * .48;
      const centerY = rect.height * .51;
      const cursor = pointer.current;
      cursor.x += (cursor.targetX - cursor.x) * .22;
      cursor.y += (cursor.targetY - cursor.y) * .22;
      cursor.force += ((cursor.inside ? 1 : 0) - cursor.force) * .14;
      const clockwiseRotation = reduceMotion ? 0 : time * .000018;
      const counterRotation = reduceMotion ? 0 : -time * .000016;

      for (let ring = 0; ring < rings.length; ring += 1) {
        const spec = rings[ring];
        const progress = ring / Math.max(1,rings.length - 1);
        context.save();
        context.beginPath();
        context.arc(centerX,centerY,spec.radius,0,Math.PI*2);
        context.setLineDash([1,5]);
        context.lineWidth = 1;
        context.strokeStyle = `rgba(242,242,237,${.055 + progress * .025})`;
        context.stroke();
        context.restore();

        if (ring % 2 === 0) {
          context.save();
          context.beginPath();
          context.arc(centerX,centerY,spec.radius + 11,0,Math.PI*2);
          context.setLineDash([]);
          context.lineWidth = .65;
          context.strokeStyle = `rgba(242,242,237,${.075 + progress * .045})`;
          context.stroke();
          context.restore();
        }
      }

      const drawLayer = (layer:HTMLCanvasElement | null,rotation:number) => {
        if (!layer) return;
        context.save();
        context.translate(centerX,centerY);
        context.rotate(rotation);
        context.translate(-centerX,-centerY);
        context.drawImage(layer,0,0,rect.width,rect.height);
        context.restore();
      };
      drawLayer(clockwiseLayer,clockwiseRotation);
      drawLayer(counterLayer,counterRotation);

      if (cursor.force > .004) {
        const interactionRadius = 140;
        const gradient = context.createRadialGradient(cursor.x,cursor.y,0,cursor.x,cursor.y,interactionRadius);
        gradient.addColorStop(0,`rgba(23,24,27,${Math.min(1,cursor.force)})`);
        gradient.addColorStop(.68,`rgba(23,24,27,${cursor.force * .78})`);
        gradient.addColorStop(1,'rgba(23,24,27,0)');
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(cursor.x,cursor.y,interactionRadius,0,Math.PI*2);
        context.fill();

        for (let ring = 0; ring < rings.length; ring += 1) {
          const spec = rings[ring];
          const rotation = spec.direction > 0 ? clockwiseRotation : counterRotation;
          context.font = `600 ${spec.fontSize}px monospace`;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillStyle = `rgba(246,246,241,${spec.opacity})`;
          context.globalAlpha = Math.min(1,cursor.force * 1.35);

          for (let index = 0; index < spec.characters; index += 1) {
            const angle = spec.baseOffset + rotation + spec.direction * index * spec.angleStep;
            const baseX = centerX + Math.cos(angle) * spec.radius;
            const baseY = centerY + Math.sin(angle) * spec.radius;
            const deltaX = baseX - cursor.x;
            const deltaY = baseY - cursor.y;
            const distanceSquared = deltaX * deltaX + deltaY * deltaY;
            if (distanceSquared >= interactionRadius * interactionRadius) continue;
            const distance = Math.sqrt(distanceSquared);
            const falloff = Math.pow(1 - distance / interactionRadius,1.65);
            const variation = .82 + ((Math.sin(index * 12.9898 + ring * 7.17) + 1) * .16);
            const scatter = falloff * 68 * cursor.force * variation;
            const normalX = deltaX / Math.max(distance,1);
            const normalY = deltaY / Math.max(distance,1);
            const side = Math.sin(index * 2.37 + ring) * scatter * .24;
            const glyphX = baseX + normalX * scatter - normalY * side;
            const glyphY = baseY + normalY * scatter + normalX * side;
            context.save();
            context.translate(glyphX,glyphY);
            context.rotate(angle + (spec.direction > 0 ? Math.PI/2 : -Math.PI/2) + scatter * .0025 * spec.direction);
            context.fillText(spec.phrase[index % spec.phrase.length],0,0);
            context.restore();
          }
        }
        context.globalAlpha = 1;
      }

      context.save();
      context.translate(centerX,centerY);
      context.fillStyle = '#f4f4ef';
      context.font = '600 7px monospace';
      context.textAlign = 'center';
      context.fillText('HLY / LIVE',0,2);
      context.restore();

    };

    drawRef.current = draw;
    let isVisible = true;
    const animate = (time:number) => {
      if (isVisible && time - previousPaint > 15) {
        draw(time);
        previousPaint = time;
      }
      animationFrame = requestAnimationFrame(animate);
    };
    const observer = new ResizeObserver(() => draw());
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) draw();
    },{ threshold:.01 });
    observer.observe(canvas);
    visibilityObserver.observe(canvas);
    if (reduceMotion) draw(); else animationFrame = requestAnimationFrame(animate);
    return () => {
      observer.disconnect();
      visibilityObserver.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  },[]);

  const move = (event:React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const targetX = event.clientX - rect.left;
    const targetY = event.clientY - rect.top;
    if (!pointer.current.inside && pointer.current.force < .02) {
      pointer.current.x = targetX;
      pointer.current.y = targetY;
    }
    pointer.current.targetX = targetX;
    pointer.current.targetY = targetY;
    pointer.current.inside = true;
    drawRef.current();
  };

  return <canvas ref={canvasRef} className="concentric-code-canvas" aria-label="由连续代码构成的互动同心圆；移动指针会让附近的字符自然散开" onPointerMove={move} onPointerEnter={move} onPointerLeave={() => { pointer.current.inside=false; drawRef.current(); }} />;
}

function CodeArtwork({ image, title }: { image:string; title:string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x:-1000, y:-1000, inside:false });
  const drawRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { willReadFrequently:true });
    if (!context) return;
    const source = new Image();
    source.src = image;
    const glyphs = '01{}[]<>/=+*;:.HLY';

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) { canvas.width=width; canvas.height=height; }
      if (!source.complete || !source.naturalWidth) return;
      const sample = document.createElement('canvas');
      sample.width = Math.ceil(rect.width); sample.height = Math.ceil(rect.height);
      const sampleContext = sample.getContext('2d', { willReadFrequently:true });
      if (!sampleContext) return;
      const scale = Math.max(rect.width/source.naturalWidth, rect.height/source.naturalHeight);
      const drawWidth = source.naturalWidth*scale, drawHeight = source.naturalHeight*scale;
      sampleContext.drawImage(source,(rect.width-drawWidth)/2,(rect.height-drawHeight)/2,drawWidth,drawHeight);
      const pixels = sampleContext.getImageData(0,0,sample.width,sample.height).data;
      context.setTransform(dpr,0,0,dpr,0,0); context.clearRect(0,0,rect.width,rect.height);
      const cell = rect.width < 600 ? 9 : 11;
      context.font = `600 ${cell*0.82}px monospace`;
      context.textAlign='center'; context.textBaseline='middle';
      for(let y=cell/2;y<rect.height;y+=cell){
        for(let x=cell/2;x<rect.width;x+=cell){
          const px=Math.min(sample.width-1,Math.floor(x)), py=Math.min(sample.height-1,Math.floor(y));
          const offset=(py*sample.width+px)*4;
          const r=pixels[offset],g=pixels[offset+1],b=pixels[offset+2],a=pixels[offset+3]/255;
          const light=(r+g+b)/3;
          if(a<.08 || light>244) continue;
          const distance=Math.hypot(pointer.current.x-x,pointer.current.y-y);
          const color=pointer.current.inside && distance<145;
          const alpha=Math.max(.18,(255-light)/255*.92);
          context.fillStyle=color?`rgba(${r},${g},${b},${alpha})`:`rgba(20,22,26,${alpha*.82})`;
          const glyph=glyphs[(Math.floor(x/cell)+Math.floor(y/cell)*3)%glyphs.length];
          context.fillText(glyph,x,y);
        }
      }
    };
    drawRef.current=draw; source.onload=draw;
    const observer=new ResizeObserver(draw); observer.observe(canvas);
    return () => observer.disconnect();
  },[image]);

  const move = (event:React.PointerEvent<HTMLCanvasElement>) => {
    const rect=event.currentTarget.getBoundingClientRect();
    pointer.current={x:event.clientX-rect.left,y:event.clientY-rect.top,inside:true}; drawRef.current();
  };

  return <canvas ref={canvasRef} className="code-artwork" aria-label={`${title}，移动指针查看彩色作品`} onPointerMove={move} onPointerEnter={move} onPointerLeave={() => { pointer.current.inside=false; drawRef.current(); }} />;
}

export default function Home() {
  const [selected, setSelected] = useState(projects[0]);

  return (
    <main className="portfolio-shell">
      <section className="hero" id="top" aria-label="何柳雨作品集首页">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-code-field" aria-hidden="true">
          {codeLines.slice(0,9).map((line,index) => <span key={line} style={{'--i':index} as React.CSSProperties}>{line}</span>)}
        </div>
        <header className="topbar">
          <a className="brand" href="#top" aria-label="回到首页">HLY<sup>®</sup></a>
          <span>VISUAL DESIGNER / CHENGDU</span>
          <span className="topbar-index">PORTFOLIO — 2026</span>
        </header>
        <div className="hero-left">
          <p className="eyebrow">AESTHETIC SYSTEM / 98—00</p>
          <h1>I turn curiosity into<span>visual systems you can feel.</span></h1>
          <p className="intro">何柳雨，视觉与品牌设计师。以线条、材质和动态秩序，把抽象灵感转化为可触摸的视觉体验。</p>
          <a className="scroll-link" href="#selected">SCROLL TO EXPLORE <b>↓</b></a>
        </div>
        <div className="hero-orbit" aria-label="互动代码同心圆"><ConcentricCodeField /></div>
        <div className="hero-foot"><span>BRANDING</span><span>VISUAL SYSTEM</span><span>ILLUSTRATION</span><span>AI / 3D</span></div>
      </section>

      <section className="selected" id="selected" aria-label="精选作品">
        <div className="projects-frame">
          <div className="section-label"><span>02 — SELECTED WORK</span><span>SCROLL TITLES / MOVE ON IMAGE</span></div>
          <div className="projects-layout">
            <nav className="project-rail" aria-label="作品目录">
              <div className="rail-intro"><small>08 PROJECTS / 2023—2026</small><p>向下滑动标题，右侧背景保持不动。移动到代码图形上，作品会在指针附近恢复彩色。</p></div>
              {projects.map((project) => (
                <a href={`/projects/${project.slug}`} key={project.id} aria-current={selected.id===project.id?'page':undefined} className={`project-link ${selected.id===project.id?'is-selected':''}`} onPointerEnter={() => setSelected(project)} onFocus={() => setSelected(project)}>
                  <span>{project.id}</span><strong>{project.cn}</strong><em>{project.en}</em><i>{project.type}</i>
                </a>
              ))}
              <div className="rail-end">END OF INDEX / KEEP CURIOUS</div>
            </nav>
            <div className="artwork-stage" role="region" aria-live="polite">
              <CodeArtwork image={selected.image} title={selected.cn} />
              <div className="artwork-code" aria-hidden="true">{codeLines.map((line,index)=><span key={line} style={{'--row':index} as React.CSSProperties}>{line}</span>)}</div>
              <div className="artwork-caption"><span>{selected.id} / 08</span><h2>{selected.cn}</h2><p>{selected.note}</p><small>{selected.type}</small><a className="project-open" href={`/projects/${selected.slug}`}>VIEW CASE ↗</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className="code-field" aria-label="关于何柳雨">
        <div className="code-rain" aria-hidden="true">
          {[...codeLines,...codeLines].map((line,index) => <span key={`${line}-${index}`} style={{'--x':`${(index*17)%94}%`,'--y':`${(index*23)%112-8}%`} as React.CSSProperties}>{line}</span>)}
        </div>
        <div className="code-grid" aria-hidden="true" />
        <div className="about-index">03 / ABOUT — 何柳雨</div>
        <p className="about-lead">Curiosity is the input.<br/><span>Visual feeling is the output.</span></p>
        <div className="about-copy">
          <p>我痴迷于线条与色彩的魔法，专注用创意打破常规。擅长品牌视觉、平面、插画、3D 与 AI 生成，并在不同媒介中寻找统一而有张力的表达。</p>
          <div className="capabilities"><span>BRAND SYSTEM</span><span>KEY VISUAL</span><span>EDITORIAL</span><span>ILLUSTRATION</span><span>3D / AI</span></div>
        </div>
        <footer><span>HLY © 2026</span><a href="#top">BACK TO TOP ↑</a><span>AVAILABLE FOR SELECTED PROJECTS</span></footer>
      </section>
    </main>
  );
}
