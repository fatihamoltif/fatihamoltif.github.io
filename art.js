const palette={x:'#382535',o:'#ae552e',r:'#f38b43',s:'#ffce82',y:'#ffcb3c',w:'#fff4d2',a:'#b6de66',g:'#60aa57',v:'#29685c',m:'#997062',l:'#a9c9ee',t:'#5192b8'}
const sprites={
plant:[
'          xxxx  ',
'  xxxx  xxaaax  ',
' xgaaaxxxaaggx  ',
' xvggaaxagvvx   ',
'  xxvgxgxxxx    ',
'    xxxgx       ',
'      xgx       ',
'  xxxxxxxxxxx   ',
'  xsrrrrrrrox   ',
'  xxxxxxxxxxx   ',
'   xrsrrrrox    ',
'   xrsoorrox    ',
'   xrrrrrrox    ',
'    xooooox     ',
'    xxxxxxx     '],
bird:[
'           xxxxx        ',
'         xxrsssrxx      ',
'        xrsssrrrrox     ',
'       xrwsxxwrrrox     ',
'       xwwsxxwwsrrox    ',
'   xxxxwwwwwwwwsroox    ',
'xxxxxxxwwwwwwwssrrroxx  ',
'       xwsswwrrorsooooxx',
'       xwwwwwosrosrooooox',
'        xwwwwwsrooooxxx ',
'         xxwssssssxx    ',
'           xxxxxxx      ',
'            x   x       ',
'           xx  xx       '],
folder:[
'  xxxxx        ',
' xswwwsxx      ',
' xsssssssxxxxx ',
' xyyyyyyyyyyyx ',
' xrrrrrrrrrrrx ',
' xrrxxxxxxxxxxx',
' xrxywwwwwwwwyx',
' xrxsyyyyyyysx ',
' xxsyyyyyyyysx ',
' xxsyyyyyyyysx ',
' xxsyyyyyyysx  ',
' xxxxxxxxxxxx  '],
moon:[
'    xxxx     ',
'   xsyx      ',
'  xsyx       ',
' xsyyx    y  ',
' xsyyx   yyy ',
' xsyyrx   y  ',
' xsyyyrxx  xx',
' xsyyyyyyxxrx',
'  xyyyyyyyox ',
'   xxrrroox  ',
'     xxxxx   '],
sun:['      x      ','  x   x   x  ','   x     x   ','     xxx     ','    xsysx    ','   xsyyyyx   ','xx xyyyyyx xx','   xyyyyyx   ','    xrrrx    ','   x xxx x   ','  x       x  ','      x      '],
sound:['     xx       ','    xsx    x  ','   xsyx  x  x ','xxxxyyx   x  x','xssxyyx x x  x','xssxyyx x x  x','xssxyyx   x  x','xxxxyyx  x  x ','   xsyx    x  ','    xsx       ','     xx       '],
mute:['     xx       ','    xsx       ','   xsyx       ','xxxxyyx x   x ','xssxyyx  x x  ','xssxyyx   x   ','xssxyyx  x x  ','xxxxyyx x   x ','   xsyx       ','    xsx       ','     xx       '],
menu:['xxxxxxxxxxxx','xxxxxxxxxxxx','            ','            ','xxxxxxxxxxxx','xxxxxxxxxxxx','            ','            ','xxxxxxxxxxxx','xxxxxxxxxxxx'],
star:['   x   ','  xyx  ',' xysy x'.replace('y ','yx'),'xyswsyx',' xysyx ','  xyx  ','   x   ']}
function icon(key){
let a=sprites[key],s=''
a.forEach((r,y)=>[...r].forEach((c,x)=>{if(palette[c])s+='<path fill="'+palette[c]+'" d="M'+x+' '+y+'h1v1h-1z"/>'}))
return '<svg class="icon" aria-hidden="true" viewBox="0 0 '+Math.max(...a.map(r=>r.length))+' '+a.length+'" shape-rendering="crispEdges">'+s+'</svg>'
}
const font={
'F':'1111111 1111111 1100000 1100000 1111110 1111110 1100000 1100000 1100000',
'a':'0000000 0000000 0111110 0000011 0111111 1100011 1100011 1100111 0111011',
't':'011000 011000 111111 111111 011000 011000 011000 011011 001110',
'i':'11 11 00 11 11 11 11 11 11',
'h':'1100000 1100000 1101110 1111111 1110011 1100011 1100011 1100011 1100011',
'’':'111 111 011 110 000 000 000 000 000',
's':'000000 000000 011111 110000 111000 011110 000011 000011 111110',
'R':'1111110 1111111 1100011 1100011 1111110 1111100 1101110 1100111 1100011',
'e':'0000000 0000000 0111110 1100011 1100011 1111111 1100000 1100011 0111110',
'r':'000000 000000 110111 111111 111000 110000 110000 110000 110000',
'c':'000000 000000 011111 111111 110000 110000 110000 111111 011111',
'L':'1100000 1100000 1100000 1100000 1100000 1100000 1100000 1111111 1111111',
'b':'1100000 1100000 1101110 1111111 1110011 1100011 1100011 1111111 1101110',
'o':'0000000 0000000 0111110 1111111 1100011 1100011 1100011 1111111 0111110',
'd':'0000011 0000011 0111011 1111111 1100111 1100011 1100011 1111111 0111011',
' ':'000 000 000 000 000 000 000 000 000'}
function lettering(text,gold=false){
 let x=0,base='',shadow=''
 for(const ch of text){
  const grid=font[ch].split(' ')
  grid.forEach((r,y)=>[...r].forEach((v,j)=>{if(v==='1'){
   let d='M'+(x+j)+' '+y+'h1v1h-1z';base+=d;if(grid[y+1]?.[j]!=='1')shadow+=d
  }}))
  x+=grid[0].length+1
 }
 return '<svg aria-hidden="true" viewBox="-1.5 -1.5 '+(x+2)+' 13" style="--units:'+(x+2)+'"><path d="'+base+'" stroke="#42263a" stroke-width="2.1" stroke-linejoin="round" transform="translate(0 1.15)"/><path d="'+base+'" stroke="#382333" stroke-width="1.85" stroke-linejoin="round"/><path d="'+base+'" fill="'+(gold?'#ffda48':'#fff7d9')+'" stroke="'+(gold?'#ffda48':'#fff7d9')+'" stroke-width=".08"/><path d="'+shadow+'" fill="'+(gold?'#ff953c':'#f1c18a')+'"/></svg>'
}
function title(){
 const h=$('h1'),a=fr?['Le Labo','de Fatiha']:['Fatiha’s','Research','Lab']
 h.setAttribute('aria-label',a.join(' '))
 h.innerHTML=a.map((t,i)=>'<span>'+lettering(t,i===a.length-1)+'</span>').join('')
}

// Scalable lettering on the contact button, sized to fit the frame on the wall.
const wantedSign = `<svg viewBox="0 0 166 111" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="noticePaper" x1="0" x2=".2" y1="0" y2="1">
   <stop stop-color="#b8652b"/><stop offset=".13" stop-color="#eab369"/>
   <stop offset=".44" stop-color="#ffdc97"/><stop offset=".76" stop-color="#ffcf83"/><stop offset="1" stop-color="#d28c48"/>
  </linearGradient>
  <g id="tack"><circle r="4" fill="#703920"/><circle cy="-1" r="3" fill="#b77130"/><circle cx="-1" cy="-2" r="1.5" fill="#ffe5a0"/></g>
 </defs>
 <path fill="url(#noticePaper)" stroke="#612f18" stroke-width="3" d="M0 0H166V111H0Z"/>
 <path fill="none" stroke="#ad642d" stroke-width="1.5" d="M6 17V92M160 17V92M17 7H149M64 103H149"/>
 <g fill="#84431f">
  <path d="M17 25H71V27H17ZM95 25H149V27H95ZM17 83H71V85H17ZM95 83H149V85H95Z"/>
  <path d="M83 20L89 26L83 32L77 26ZM83 78L89 84L83 90L77 84Z"/>
 </g>
 <g fill="#502317" transform="translate(11 38) scale(.99 1)">
  <path d="M0 0H10V5H8L10 22L13 9H17L20 22L22 5H20V0H30V5H28L24 34H18L15 21L12 34H6L2 5H0Z"/>
  <path fill-rule="evenodd" d="M31 34V29H33L39 0H47L53 29H55V34H44V29H46L45 24H40L39 29H41V34ZM40 19H45L42.5 7Z"/>
  <path d="M57 0H66L74 21V5H72V0H82V5H80V34H73L65 14V29H67V34H57V29H59V5H57Z"/>
  <path d="M84 0H103V11H99V5H97V29H100V34H87V29H90V5H88V11H84Z"/>
  <path d="M106 0H124V10H119V5H114V14H121V19H114V29H119V24H124V34H106V29H108V5H106Z"/>
  <path fill-rule="evenodd" d="M127 0H142L146 5V29L142 34H127V29H129V5H127ZM135 5V29H138L140 27V7L138 5Z"/>
 </g>
 <use href="#tack" x="10" y="10"/><use href="#tack" x="156" y="10"/><use href="#tack" x="156" y="101"/>
</svg>`
