// Duplicate keys in object literals, found with a real parser.
const fs=require("fs"), acorn=require("acorn"), walk=require("acorn-walk");
const file=process.argv[2];
const src=fs.readFileSync(file,"utf8");
const re=/<script>([\s\S]*?)<\/script>/g; let m, found=0;
while((m=re.exec(src))){
  const code=m[1], base=src.slice(0,m.index+8).split("\n").length-1;
  let ast; try{ ast=acorn.parse(code,{ecmaVersion:"latest",locations:true,allowReturnOutsideFunction:true}); }catch(e){ console.log("parse error: "+e.message); continue; }
  walk.full(ast,node=>{
    if(node.type!=="ObjectExpression")return;
    const seen=new Map();
    for(const p of node.properties){
      if(p.type!=="Property"||p.computed)continue;
      const k=(p.key.type==="Identifier"?p.key.name:String(p.key.value))+(p.kind==="get"?"#get":p.kind==="set"?"#set":"");
      if(seen.has(k)){ found++; console.log(`  ${k.replace(/#.*/,"")}: line ${seen.get(k)+base} and again at line ${p.loc.start.line+base}`); }
      else seen.set(k,p.loc.start.line);
    }
  });
}
console.log(found+" duplicate keys");
