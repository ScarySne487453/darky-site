(() => {
  const portrait = document.getElementById("portrait");
  const codeLines = [...document.querySelectorAll("#codeLines span")];
  const phaseLabel = document.getElementById("phaseLabel");
  const counter = document.getElementById("counter");
  if (!portrait) return;

  // Each cell is calculated from a face silhouette and shaded with text glyphs.
  const glyphs = " .,:;irsXA253hMHGS#9B&@";
  const width = 112;
  const height = 48;
  const phases = [
    {name:"AWAKENING",line:1,glow:0.1},
    {name:"THE MASK",line:4,glow:0.35},
    {name:"ONE-EYED KING",line:8,glow:0.75},
    {name:"REBIRTH",line:10,glow:0.45}
  ];
  let lastPhase = -1;
  let frame = 0;

  function shape(x,y) {
    const nx = (x - width/2)/(width*.43);
    const ny = (y - height*.48)/(height*.49);
    const hairline = y < 9 + Math.sin(x*.17)*2.5;
    const hair = Math.abs(nx) < .93 && y < 20 + Math.sin(x*.13)*5 && !hairline;
    const head = (nx*nx/.56 + Math.pow((ny+.02)/.91,2)) < 1;
    const neck = Math.abs(nx) < .25 && y > 34 && y < 43;
    const shoulders = y > 39 && Math.abs(nx) < 1.12 && y < 48 && (Math.abs(nx) + (y-40)*.025 < 1.16);
    if (!(hair || head || neck || shoulders)) return 0;
    let shade = hair ? .72 : head ? .36 : .22;
    // Left fringe, jagged strands and a darker side of the face.
    if (hair && (Math.sin(x*.55+y*.8) > .35 || x < 30 || x > 82)) shade += .2;
    if (head && x < 48) shade += .18;
    // Eye sockets and one exposed ghoul eye.
    const eyeL = Math.abs(x-42)<7 && Math.abs(y-22)<2.1;
    const eyeR = Math.abs(x-68)<8 && Math.abs(y-22)<2.1;
    if (eyeL || eyeR) shade = eyeR ? .95 : .1;
    if (head && y > 27 && y < 31 && Math.abs(nx)<.27) shade += .15;
    // Mask texture across the lower face.
    if (head && y > 29 && y < 36 && Math.sin(x*1.6+y*.9)>.15) shade += .28;
    // Red kagune-like motion behind the shoulder.
    const tendril = (Math.abs(y-(31+Math.sin(x*.14+frame*.025)*8))<1.3 && x>72 && x<108);
    if (tendril) shade = .88;
    return Math.max(0,Math.min(1,shade));
  }

  function draw() {
    const t = frame * .025;
    let output = "";
    for (let y=0;y<height;y++) {
      for (let x=0;x<width;x++) {
        const d = shape(x,y);
        const flicker = Math.sin(t+x*.09+y*.13)*.045;
        const index = Math.max(0,Math.min(glyphs.length-1,Math.floor((d+flicker)*(glyphs.length-1))));
        output += glyphs[index];
      }
      output += "\n";
    }
    portrait.textContent = output;
  }

  function animate() {
    frame++;
    const phaseIndex = Math.floor((frame/95)%phases.length);
    if (phaseIndex !== lastPhase) {
      lastPhase = phaseIndex;
      codeLines.forEach((line,i)=>line.classList.toggle("active",i===phases[phaseIndex].line));
      phaseLabel.textContent = "PHASE: " + phases[phaseIndex].name;
    }
    if (frame % 3 === 0) draw();
    requestAnimationFrame(animate);
  }
  draw();
  animate();

  // Count-up is intentionally restrained and runs once.
  if (counter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const target = 1000, start = performance.now(), duration = 1400;
    const tick = now => {
      const p = Math.min(1,(now-start)/duration);
      counter.textContent = Math.floor(target*(1-Math.pow(1-p,3))).toString();
      if (p<1) requestAnimationFrame(tick);
    };
    counter.textContent = "0";
    requestAnimationFrame(tick);
  }
})();