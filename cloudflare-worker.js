const ALLOWED_ORIGIN = "https://fabiomaionese-gif.github.io";
const MODEL = "gemini-3.5-flash-lite";
function cors(origin) {
  const allowed = origin === ALLOWED_ORIGIN || origin === "https://fabiomaionese-gif.github.io";
  return {"Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGIN,"Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"};
}
function json(data,status=200,headers={}) { return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8",...headers}}); }
export default {
 async fetch(request,env) {
  const origin=request.headers.get("Origin")||""; const headers=cors(origin);
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers});
  if(origin && origin!==ALLOWED_ORIGIN) return json({error:"Origem não autorizada."},403,headers);
  if(request.method==="GET") return json({ok:true,service:"MASTER STUDY IA",model:MODEL},200,headers);
  if(request.method!=="POST") return json({error:"Método não permitido."},405,headers);
  if(!env.GEMINI_API_KEY) return json({error:"Segredo GEMINI_API_KEY não configurado no Worker."},500,headers);
  let body; try { body=await request.json(); } catch { return json({error:"JSON inválido."},400,headers); }
  const {exam,subject,topic,board,basis,difficulty,count}=body||{};
  if(!subject||!board||!difficulty||!Number.isInteger(count)||count<1||count>10) return json({error:"Informe disciplina, banca, dificuldade e de 1 a 10 questões."},400,headers);
  const safe=(v,n=180)=>String(v||"").slice(0,n);
  const basisText=basis==="past"?"Use padrões gerais observáveis em provas anteriores da banca, sem copiar enunciados ou alternativas." : basis==="mixed"?"Combine características gerais do estilo da banca com elaboração original inspirada em padrões de provas anteriores, sem copiar questões." : "Crie questões inéditas com características gerais do perfil da banca.";
  const prompt=`Você é elaborador de questões para concursos públicos brasileiros. Gere exatamente ${count} questões originais em português do Brasil. Concurso: ${safe(exam)}. Disciplina: ${safe(subject)}. Assunto: ${safe(topic||"geral")}. Perfil de banca solicitado: ${safe(board)}. Dificuldade: ${safe(difficulty)}. ${basisText}
Regras: cinco alternativas plausíveis A-E; somente uma correta; evite ambiguidades; não invente citação literal de lei; quando houver legislação, cobre conceitos de forma correta e não atribua artigo sem segurança; explicação didática justifica o gabarito e, quando útil, aponta a pegadinha. Não afirme que a questão veio de prova real. Retorne SOMENTE JSON válido no formato {"questions":[{"statement":"...","options":["...","...","...","...","..."],"answer":0,"explanation":"...","topic":"...","difficulty":"..."}]}. answer é índice 0 a 4.`;
  try {
   const upstream=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.7,responseMimeType:"application/json",maxOutputTokens:8192}})});
   const raw=await upstream.json(); if(!upstream.ok) return json({error:raw?.error?.message||`Gemini respondeu HTTP ${upstream.status}. Verifique a disponibilidade gratuita do projeto/modelo no AI Studio.`},upstream.status,headers);
   const text=raw?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||""; let parsed; try{parsed=JSON.parse(text);}catch{return json({error:"A resposta da IA não veio em JSON válido. Tente novamente."},502,headers);}
   if(!Array.isArray(parsed.questions)||parsed.questions.length!==count) return json({error:"A IA retornou quantidade diferente da solicitada. Tente novamente."},502,headers);
   for(const q of parsed.questions){if(typeof q.statement!=="string"||!Array.isArray(q.options)||q.options.length!==5||!Number.isInteger(q.answer)||q.answer<0||q.answer>4||typeof q.explanation!=="string")return json({error:"A IA retornou questão fora do formato esperado."},502,headers);}
   return json({questions:parsed.questions,model:MODEL},200,headers);
  } catch(e){return json({error:"Falha ao conectar ao Gemini. Tente novamente."},502,headers);}
 }
};
