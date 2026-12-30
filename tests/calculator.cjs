const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox={};
vm.runInNewContext(fs.readFileSync('script.js','utf8'),sandbox);
const impact=sandbox.impact;
const check=([p,c,d], expected)=>{
 const res=impact(p,c,d);
 for (const [k,v] of Object.entries(expected)) assert.equal(res[k],v,JSON.stringify([p,c,d])+k);
}
check(['700','490','10'],{state:'more',percentage:50,before:21000n,after:14000n,orders:15n});
check(['1 000,00','650.50','0'],{state:'same',before:34950n});
check(['100','80','10,5'],{state:'more',orders:22n,after:950n});
check(['700','490','30'],{state:'loss',after:0n});
check(['700','490','31'],{state:'loss',after:-700n});
check(['100.00','0','100'],{state:'loss',after:0n});
check(['150','150','5'],{state:'base',before:0n});
check(['15,95','14,93','0.5'],{state:'more',before:102n,after:94n,orders:11n});
check(['100','0','15'],{state:'more',orders:12n});
check(['','','0'],{error:'price'});
check(['0','0','5'],{error:'price'});
check(['50','-3','3'],{error:'cost'});
check(['12.12','0','1.000'],{error:'discount'});
check(['99','0','101'],{error:'discount'});
check(['2,30','1,5','100'],{state:'loss',after:-150n});
check(['-2','2','1'],{error:'price'});
check(['1e3','0','25'],{error:'price'});
check(['99999999,99','0','0'],{state:'same'});
check(['100000000','0','1'],{error:'price'});
let n=0;
for(let i=5;i<600;i+=17) for(let j=0;j<i;j+=3) for(let r=0;r<=100;r+=5){
 const res=impact(String(i), String(j), String(r));
 if(res.state==='more'){
 assert.ok(res.orders*res.after>=res.before*10n);
 assert.ok((res.orders-1n)*res.after<res.before*10n);
 }else if(res.state==='same'){ assert.equal(res.before,res.after); }
 else assert.ok(res.after<=0n);
 n++;
}
console.log('19 threshold and validation checks plus',n,'order calculations passed');
