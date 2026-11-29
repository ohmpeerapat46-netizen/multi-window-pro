const {getStore}=require("@netlify/blobs");
const crypto=require("node:crypto");
const store=()=>getStore("mwpro-data");
const json=(statusCode,body)=>({statusCode,headers:{"Content-Type":"application/json","Cache-Control":"no-store"},body:JSON.stringify(body)});
const parse=e=>{try{return JSON.parse(e.body||"{}")}catch{return {}}};
const hash=s=>crypto.createHash("sha256").update(s).digest("hex");
const sign=data=>{const payload=Buffer.from(JSON.stringify(data)).toString("base64url");const sig=crypto.createHmac("sha256",process.env.SESSION_SECRET||"").update(payload).digest("base64url");return payload+"."+sig};
const verify=token=>{if(!process.env.SESSION_SECRET)throw Error("Server SESSION_SECRET is not configured");const [p,s]=String(token||"").split(".");if(!p||!s)throw Error("Invalid session");const expected=crypto.createHmac("sha256",process.env.SESSION_SECRET).update(p).digest();const actual=Buffer.from(s,"base64url");if(actual.length!==expected.length||!crypto.timingSafeEqual(actual,expected))throw Error("Invalid session");const data=JSON.parse(Buffer.from(p,"base64url").toString());if(data.exp<Date.now())throw Error("Session expired");return data};
const bearer=e=>(e.headers?.authorization||e.headers?.Authorization||"").replace(/^Bearer\s+/i,"");
async function getLicense(id){return await (await store()).get("license:"+id,{type:"json"})}
async function putLicense(id,data){return (await store()).setJSON("license:"+id,data)}
async function requireLicense(e){const session=verify(bearer(e));const lic=await getLicense(session.id);if(!lic||lic.revoked)throw Error("License is invalid or revoked");return {id:session.id,lic}}
function adminOK(key){const a=process.env.ADMIN_KEY;if(!a)throw Error("Server ADMIN_KEY is not configured");const x=Buffer.from(String(key||""));const y=Buffer.from(a);return x.length===y.length&&crypto.timingSafeEqual(x,y)}
module.exports={store,json,parse,hash,sign,verify,bearer,getLicense,putLicense,requireLicense,adminOK};