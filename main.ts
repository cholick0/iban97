import{readFileSync,writeFileSync,readdirSync,mkdirSync}from'fs';
const idir=process.env.INPUT_DIR||'/input',odir=process.env.OUTPUT_DIR||'/output';
const name=readdirSync(idir)[0];
let b=readFileSync(idir+'/'+name);
if(b.length&&b[b.length-1]!=10)b=Buffer.concat([b,Buffer.from([10])]);
let out=Buffer.allocUnsafe(Math.max(1<<22,b.length)),o=0,cap=out.length-11;
const grow=()=>{const n=Buffer.allocUnsafe(out.length*2);out.copy(n);out=n;cap=out.length-11};
let i=0;const L=b.length;
while(i<L){
 if(o>cap)grow();
 let cc0=88,cc1=88,valid=0,n=0,rem=0,head=0,bad=0;
 // first two letters
 for(let k=0;k<2;k++){
  while(b[i]==32)i++;
  let c=b[i];
  if(c==10){i++;bad=2;break}
  if(c>=97&&c<=122)c-=32;
  if(c<65||c>90){bad=1;break}
  if(k==0)cc0=c;else cc1=c;
  i++;n++;
 }
 if(bad){cc0=88;cc1=88}
 if(!bad){
  // check digits
  for(let k=0;k<2;k++){
   while(b[i]==32)i++;
   const c=b[i];
   if(c==10){i++;bad=2;break}
   if(c<48||c>57){bad=1;break}
   head=head*10+c-48;i++;n++;
  }
  if(!bad){
   head=((cc0-55)*100+(cc1-55))*100+head;
   let t=0;
   for(;;){
    const c=b[i++];
    if(c>=48&&c<=57){rem=rem*10+c-48;n++}
    else if(c==32)continue;
    else if(c>=65&&c<=90){rem=rem*100+c-55;n++}
    else if(c>=97&&c<=122){rem=rem*100+c-87;n++}
    else if(c==10)break;
    else{bad=1;break}
    if(n>34){bad=1;break}
    if(++t==6){rem%=97;t=0}
   }
   if(!bad&&n>=15&&(rem%97*27+head)%97==1)valid=1;
  }
 }
 if(bad==1){const j=b.indexOf(10,i);i=j<0?L:j+1}
 out[o++]=cc0;out[o++]=cc1;out[o++]=32;
 if(valid){out[o++]=86;out[o++]=65;out[o++]=76;out[o++]=73;out[o++]=68}
 else{out[o++]=73;out[o++]=78;out[o++]=86;out[o++]=65;out[o++]=76;out[o++]=73;out[o++]=68}
 out[o++]=10;
}
mkdirSync(odir,{recursive:true});
writeFileSync(odir+'/'+(name.endsWith('.in')?name.slice(0,-3):name)+'.out',out.subarray(0,o));
