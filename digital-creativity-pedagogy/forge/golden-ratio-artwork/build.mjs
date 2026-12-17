import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

// visual-forger 1.3.0 · imagine/diagram route. Edit here, then regenerate.
const SEED = 6180382;
const W = 1600, H = 900;
const paper = '#F7F2E8', ink = '#111111', accent = '#B45B43', muted = '#5B5953', pale = '#E5DBCC';
const out = path.resolve('docs/assets/images/master-lectures/golden-ratio');
await fs.mkdir(out, { recursive: true });
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const t = (x,y,s,size=46,color=ink,weight=400,anchor='start') => `<text x="${x}" y="${y}" fill="${color}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
const line = (x1,y1,x2,y2,c=ink,w=3,dash='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const rect = (x,y,w,h,fill='none',stroke='none',sw=1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const wrap = (label,inside) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"><rect width="${W}" height="${H}" fill="${paper}"/>${inside}</svg>`;
const head = title => t(96,118,title,58,ink,500);
const plateFile = 'docs/assets/images/master-lectures/golden-ratio/lacma-ball-934d73f9693f.webp';
const plateData = `data:image/jpeg;base64,${(await sharp(plateFile).resize({width:760}).jpeg({quality:74}).toBuffer()).toString('base64')}`;
const coverSourceFile = 'docs/assets/images/master-lectures/golden-ratio/golden-square-source-4cd466012f33.png';
const coverData = `data:image/png;base64,${(await fs.readFile(coverSourceFile)).toString('base64')}`;
const results=[];
function add(slug,title,description,alt,body,formulas=[]){results.push({slug,title,description,alt,svg:wrap(alt,body),formulas});}

add('cover','Golden ratio cover','Zilverspreeuw’s golden-ratio square beside the master-lecture title.','The original six-colour golden-ratio tiling is shown intact beside the title Can a number make an image harmonious?',
 t(96,150,'MASTER LECTURE · THE GOLDEN RATIO',31,accent,500)+t(96,290,'Can a number',72,ink,500)+t(96,395,'make an image',72,ink,500)+t(96,500,'harmonious?',72,ink,500)+line(96,555,740,555,accent,5)+t(96,645,'Images · pages · judgement',36,muted,400)+line(820,120,820,780,pale,3)+`<image href="${coverData}" x="870" y="105" width="610" height="610"/>`+t(870,805,'Zilverspreeuw · CC BY-SA 4.0',28,muted,400),[]);

add('split','One whole; two parts','A 1000-unit line divided near 618 and 382.','Golden split: 618 units and 382 units make a whole of 1000.',
 head('One whole. Two parts.')+rect(180,310,766.36,190,ink)+rect(946.36,310,473.64,190,accent)+t(563.18,435,'618',80,paper,500,'middle')+t(1183.18,435,'382',80,paper,500,'middle')+line(180,570,1420,570,ink,3)+t(180,680,'whole ÷ long ≈ long ÷ short',46,ink,400)+t(180,755,'≈ 1.618',65,accent,500),
 [{display:'(a+b)/a = a/b = φ',latex:'\\frac{a+b}{a}=\\frac{a}{b}=\\varphi',explanation:'The whole relates to the longer part as the longer relates to the shorter.',citation:'(Lidwell 2015, 121)'}]);

add('sequence','Fibonacci sequence','Neighbouring Fibonacci numbers approach the golden ratio.','The sequence 1, 1, 2, 3, 5, 8, 13, 21 runs across the page.',
 head('Add the previous two.')+[1,1,2,3,5,8,13,21].map((n,i)=>t(160+i*185,398,String(n),i<6?84:72,i%2?accent:ink,500,'middle')).join('')+line(95,460,1510,460,muted,2)+t(110,585,'8 ÷ 5 = 1.6',48,ink)+t(110,665,'13 ÷ 8 = 1.625',48,ink)+t(110,775,'Closer to 1.618',60,accent,500),
 [{display:'F(n+1)=F(n)+F(n−1)',latex:'F_{n+1}=F_n+F_{n-1}',explanation:'Each Fibonacci term adds the previous two.',citation:'(Lidwell 2015, 96)'}]);

add('spiral','Fibonacci squares','A tiled 13:8 rectangle with approximate quarter-circle arcs.','Fibonacci squares 8, 5, 3, 2, 1 and 1 form a near-golden rectangle with a curved arc.',
 head('A spiral can be drawn.')+`<g transform="translate(390 195) scale(60)"><rect x="0" y="0" width="13" height="8" fill="${pale}" stroke="${ink}" stroke-width=".06"/><rect x="0" y="0" width="8" height="8" fill="#D3BBAA" stroke="${ink}" stroke-width=".06"/><rect x="8" y="0" width="5" height="5" fill="#E7CCAF" stroke="${ink}" stroke-width=".06"/><rect x="10" y="5" width="3" height="3" fill="#C5C9B9" stroke="${ink}" stroke-width=".06"/><rect x="8" y="6" width="2" height="2" fill="#D9D4C5" stroke="${ink}" stroke-width=".06"/><rect x="8" y="5" width="1" height="1" fill="${paper}" stroke="${ink}" stroke-width=".06"/><rect x="9" y="5" width="1" height="1" fill="#F1E8D9" stroke="${ink}" stroke-width=".06"/><path d="M0 8 A8 8 0 0 1 8 0 A5 5 0 0 1 13 5 A3 3 0 0 1 10 8 A2 2 0 0 1 8 6 A1 1 0 0 1 9 5" fill="none" stroke="${accent}" stroke-width=".12"/></g>`+t(95,825,'13 ÷ 8 = 1.625: close, not exact.',42,ink),
 [{display:'13/8=1.625≈φ',latex:'13/8=1.625\\approx\\varphi',explanation:'The ratio of adjacent Fibonacci numbers approaches φ.',citation:'(Lidwell 2015, 96)'}]);

add('history','History of the ratio','Greek geometry, Pacioli and present-day design as separate steps.','A three-point timeline: Greek geometry, Pacioli, design today.',
 head('An idea has a history.')+line(205,455,1395,455,ink,4)+[260,800,1335].map(x=>`<circle cx="${x}" cy="455" r="18" fill="${accent}"/>`).join('')+t(260,380,'Greek geometry',40,ink,500,'middle')+t(800,380,'Pacioli',40,ink,500,'middle')+t(1335,380,'Today',40,ink,500,'middle')+t(260,540,'a line',32,muted,400,'middle')+t(800,540,'a treatise',32,muted,400,'middle')+t(1335,540,'a choice',32,muted,400,'middle')+t(96,785,'An overlay is not proof of an artist’s plan.',42,ink),[]);

let dots='';for(let n=0;n<340;n++){const a=n*137.5*Math.PI/180,r=22*Math.sqrt(n),x=820+r*Math.cos(a),y=480+r*Math.sin(a);if(x>355&&x<1335&&y>195&&y<755)dots+=`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="6.4" fill="${n%5===0?ink:accent}"/>`;}
add('plant','Phyllotaxis model','A seeded 137.5-degree turning model for a flower head.','A mathematical model of 340 florets, each turned about 137.5 degrees.',
 head('Some plants turn as they grow.')+dots+rect(90,735,650,94,paper)+t(110,785,'about 137.5° each step',38,ink)+t(110,824,'model, not photograph',30,muted),
 [{display:'θₙ=n×137.5°; rₙ=22√n',latex:'\\theta_n=n(137.5^\\circ),\\ r_n=22\\sqrt{n}',explanation:'A simple planar phyllotaxis model places each floret at a golden-angle step.',citation:'(Prusinkiewicz and Lindenmayer 2004, 102)'}]);

const guide=(x,y,w,h,kind='golden')=>{
 const ratios=kind==='thirds'?[1/3,2/3]:[0.381966,0.618034];
 return ratios.map(v=>line(x+w*v,y,x+w*v,y+h,accent,3,'12 10')+line(x,y+h*v,x+w,y+h*v,accent,3,'12 10')).join('');
};
const plate=(x,y,w,h,shift=0)=>`<clipPath id="clip-${x}-${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><image href="${plateData}" x="${x+shift}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" clip-path="url(#clip-${x}-${y})"/>`;
add('crop','Image crop grid','A real 1833 fashion plate with exact 38.1966 and 61.8034 percent guides.','A public-domain Paris ball-dress plate under golden-section guides; the full garment remains visible.',
 head('Look before you crop.')+rect(280,185,1040,575,pale,ink,4)+plate(610,192,365,560)+guide(280,185,1040,575)+t(95,830,'The grid does not prove the artist used it.',38,ink),[]);

let comp=head('Which crop tells the story?');
for(let i=0;i<3;i++){
 const x=96+i*505,y=235,w=405,h=420;
 comp+=rect(x,y,w,h,pale,ink,3)+plate(x+65+[0,-22,30][i],y+3,270,h-6)+rect(x,y,w,h,'none',ink,3);
 if(i<2)comp+=guide(x,y,w,h,i===0?'golden':'thirds');
 comp+=t(x+202,735,['golden guide','thirds','free'][i],38,ink,500,'middle');
}
add('compare','Three crop choices','Three framed views of one public-domain fashion plate, with exact golden and thirds guides.','The same 1833 ball-dress plate framed three ways: golden guide, thirds and free crop.',comp,[]);

add('page','Assignment layout','A readable image-and-text page divided after margins and a gutter.','Assignment page with a large image area and a narrower text and source area.',
 head('Divide usable space.')+rect(260,190,1080,575,'#FFFFFF',ink,4)+rect(305,240,586.514,475,'#C9A88F')+`<path d="M380 660 Q540 370 700 505 T875 300" fill="none" stroke="${paper}" stroke-width="36"/>`+rect(965,255,325,20,ink)+rect(965,320,275,11,muted)+rect(965,360,305,11,muted)+rect(965,400,255,11,muted)+rect(965,545,290,9,accent)+rect(965,575,255,9,accent)+t(390,830,'about 62%',36,ink)+t(1020,830,'about 38%',36,ink),[]);

let lab=head('Make three crops.');
for(let i=0;i<3;i++){
 const x=140+i*450,y=230,w=390,h=400;
 lab+=rect(x,y,w,h,pale,ink,3)+plate(x+68+[0,-18,25][i],y+4,255,h-8)+rect(x,y,w,h,'none',ink,3);
 if(i<2)lab+=guide(x,y,w,h,i===0?'golden':'thirds');
 lab+=t(x+195,713,['golden','thirds','free'][i],42,ink,500,'middle');
}
add('lab-crops','Crop comparison lab','Three fashion-plate frames for a crop comparison exercise.','Three crops of the same public-domain ball-dress plate, with golden and thirds guides and a free crop.',lab+t(96,815,'Choose one. Say why.',44,ink),[]);

add('lab-page','Page revision lab','A first grid and a clearer revision shown side by side.','A draft page and a revised page with improved reading order.',
 head('Make it readable.')+rect(145,205,575,470,'#FFFFFF',ink,3)+rect(190,250,340,350,'#C9A88F')+rect(555,252,115,22,ink)+line(555,320,675,320,muted,10)+line(555,365,675,365,muted,10)+line(790,440,900,440,accent,5)+`<path d="M885 425L915 440L885 455" fill="none" stroke="${accent}" stroke-width="5"/>`+rect(970,205,485,470,'#FFFFFF',ink,3)+rect(1015,245,395,220,'#C9A88F')+rect(1015,505,300,22,ink)+line(1015,575,1400,575,muted,10)+line(1015,615,1370,615,muted,10)+t(145,770,'first grid',38,ink)+t(980,770,'clearer revision',38,ink),[]);

const oldIndexPath=path.join(out,'figcaption-data.json');
const current=[];
for(const r of results){
 const hash=crypto.createHash('sha256').update(r.svg).digest('hex');
 const stem=`gr-${r.slug}-${hash.slice(0,12)}`;
 const svgName=`${stem}.svg`,pngName=`${stem}.png`;
 const svgPath=path.join(out,svgName),pngPath=path.join(out,pngName);
 try{const b=await fs.readFile(svgPath,'utf8');if(b!==r.svg)throw Error(`immutable collision ${svgPath}`);}catch(e){if(e.code==='ENOENT')await fs.writeFile(svgPath,r.svg);else throw e;}
 try{await fs.access(pngPath);}catch{await sharp(Buffer.from(r.svg)).png().toFile(pngPath);}
 const record={uuid:`${hash.slice(0,8)}-${hash.slice(8,12)}-4${hash.slice(13,16)}-a${hash.slice(17,20)}-${hash.slice(20,32)}`,fractal_hash256:hash,slug:r.slug,title:r.title,description:r.description,alt:r.alt,authorship:'Rubén Vega Balbás · visual-forger 1.3.0 studio route',date:'2026-12-16',license:r.slug==='cover'?'CC BY-SA 4.0':'CC BY-NC-SA 4.0',delivery_svg:`/assets/images/master-lectures/golden-ratio/${svgName}`,delivery_png:`/assets/images/master-lectures/golden-ratio/${pngName}`,formulas:r.formulas};
 if(r.slug==='cover'){record.authorship='Zilverspreeuw · cover arrangement by Rubén Vega Balbás';record.source_image='GoldenSquare 6.png';record.source_url='https://commons.wikimedia.org/wiki/File:GoldenSquare_6.png';record.source_license='CC BY-SA 4.0';record.modifications='Original diagram shown intact; title and course arrangement added.';}
 if(['crop','compare','lab-crops'].includes(r.slug)){record.source_image='Fashion Plate (Paris Ball Dress), 1833 · LACMA';record.source_url='https://commons.wikimedia.org/wiki/File:Fashion_Plate_(Paris_Ball_Dress)_LACMA_M.86.266.497.jpg';record.source_license='Public domain';}
 current.push(record);
}
await fs.writeFile(oldIndexPath,JSON.stringify({schema_version:1,current_release:'2026-12-17-golden-ratio-v4',figures:current},null,2)+'\n');
await fs.writeFile(path.join(out,'current.json'),JSON.stringify(Object.fromEntries(current.map(r=>[r.slug,{svg:r.delivery_svg,png:r.delivery_png,uuid:r.uuid}])),null,2)+'\n');
await fs.writeFile(path.resolve('digital-creativity-pedagogy/forge/golden-ratio-artwork/proof.json'),JSON.stringify({seed:SEED,tool:'visual-forger 1.3.0 imagine/diagram',source_sha256:crypto.createHash('sha256').update(await fs.readFile(new URL(import.meta.url))).digest('hex'),figures:current.map(({slug,fractal_hash256,uuid})=>({slug,fractal_hash256,uuid}))},null,2)+'\n');
console.log(current.map(r=>`${r.slug} ${r.delivery_svg}`).join('\n'));
