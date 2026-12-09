const STORAGE_KEY = "mbti_deep_assessment_v1";
let questions = [];
let state = {answers:{}, index:0, completed:false, result:null};
const $ = id => document.getElementById(id);
const screens = ["home","quiz","review","results"];
const typeProfiles = {"ISTJ": ["重视事实、责任与可依循的流程", "倾向先核对已知信息，再按步骤推进", "可靠执行、细节检查和持续跟进", "可能在变化初期更希望先确认依据", "通常以稳定行动和明确承诺表达关心", "偏好目标清晰、标准明确且可独立负责的任务", "压力下可能更坚持熟悉流程，需留意适时调整"], "ISFJ": ["关注具体需求、经验与关系责任", "倾向结合现实细节与他人处境判断", "支持协作、维护秩序和持续跟进", "可能把他人需求放在自己之前", "重视体贴、稳定和互惠", "偏好职责清晰、成果可见且协作稳定的环境", "压力下可能过度承担，需明确个人边界"], "INFJ": ["倾向整合信息、寻找意义并考虑价值影响", "常从整体模式推演长期可能性", "长期洞察、深度倾听和价值整合", "可能对复杂问题投入过多内在推演", "重视深度、真诚与价值一致", "偏好自主且具有长期意义的工作", "压力下可能反复思考，需回到可执行步骤"], "INTJ": ["倾向构建系统、分析模式并规划长期路径", "常把信息组织成模型、策略或结构", "战略拆解、独立分析和系统优化", "可能低估沟通中的情绪与现实阻力", "重视坦诚、能力互信和思想独立", "偏好自主、复杂且允许持续改进的任务", "压力下可能变得僵化或过度批判"], "ISTP": ["关注当前事实、机制和实际问题", "倾向通过观察、拆解和试验理解系统", "独立排障、灵活操作和临场分析", "可能较少主动说明自己的思考过程", "重视空间、直接沟通和实际帮助", "偏好实践性、技术性和自主度较高的任务", "压力下可能暂时抽离，需主动沟通需求"], "ISFP": ["关注具体体验、个人价值与审美感受", "倾向结合现场感受和个人原则判断", "细致观察、灵活回应和体验敏感", "可能不愿过早处理冲突或长期规划", "重视尊重、真诚与个人空间", "偏好有自主空间、可见成果或审美表达的任务", "压力下可能回避高压对抗，需拆分问题"], "INFP": ["关注内在价值、意义和多种可能", "常从价值主题与潜在联系理解信息", "创意表达、同理理解和独立思考", "理想与现实落差可能带来犹豫", "重视真诚、尊重和价值共鸣", "偏好自主、有意义且允许探索的任务", "压力下可能自我怀疑，需设定小步目标"], "INTP": ["倾向分析概念、追问原理并检验逻辑", "常通过抽象模型和概念关系组织信息", "独立研究、逻辑分析和问题重构", "可能延迟落地或忽略沟通节奏", "重视思想交流和观点空间", "偏好复杂、开放且可深入研究的问题", "压力下可能陷入过度分析，需设定决策期限"], "ESTP": ["关注现场信息、行动机会和即时反馈", "倾向快速读取环境并通过行动验证判断", "快速应对、资源调动和实践解决问题", "可能低估长期后果或准备成本", "通常直接、活跃，偏好清楚反馈", "偏好变化快、实践性强且结果及时的环境", "压力下可能冲动行动，需增加风险检查"], "ESFP": ["关注当下体验、人际氛围与实际参与", "倾向从现场互动和具体体验中获取信息", "带动互动、现场协调和灵活回应", "长期规划可能需要额外结构支持", "常以热情、陪伴和即时回应建立联系", "偏好互动多、反馈快且有实际参与感的任务", "压力下可能过度寻求外部刺激，需留出恢复时间"], "ENFP": ["倾向探索可能性、联系与个人价值", "容易从一个想法延伸出多种方向", "创意联想、激发讨论和发现机会", "兴趣扩散可能影响持续收尾", "重视真诚、成长和思想开放", "偏好自主、变化和创新空间", "压力下可能分散或过度承诺，需收敛优先级"], "ENTP": ["倾向挑战假设、探索方案并进行概念辩论", "善于重构问题并比较多种解释", "创新构想、观点碰撞和策略发散", "可能忽略执行细节或让讨论显得尖锐", "重视思想碰撞与表达自由", "偏好复杂、多变且允许试错的任务", "压力下可能持续争辩，需关注共识与落地"], "ESTJ": ["倾向组织资源、明确标准并推动落实", "偏好可验证信息、明确目标和行动步骤", "协调流程、推进执行和明确责任", "可能过快要求统一标准或忽略个体差异", "重视可靠、清晰和责任兑现", "偏好职责明确、结果可衡量的环境", "压力下可能加强控制，需保留反馈空间"], "ESFJ": ["关注具体需求、合作关系和团队秩序", "倾向结合现实情况与群体需要判断", "团队协调、持续支持和组织沟通", "可能过度在意外界评价或承担过多", "重视互惠、参与感和关系稳定", "偏好协作清晰、目标具体的工作", "压力下可能过度承担，需明确优先级"], "ENFJ": ["关注群体发展、价值目标和人际动态", "常整合不同观点并关注长期成长", "沟通鼓励、组织共识和支持发展", "可能过度介入他人问题而忽略自身", "重视成长、合作和关系质量", "偏好协作、沟通与发展导向任务", "压力下可能忽略自身需求，需建立边界"], "ENTJ": ["关注系统效率、长期目标和决策推进", "倾向整合信息、制定策略并推动执行", "组织复杂任务、决策推进和资源配置", "可能低估他人适应节奏或表达方式", "重视坦率、共同目标和执行承诺", "偏好挑战性、责任清晰且有决策空间的工作", "压力下可能显得强势，需主动倾听不同意见"]};

async function init(){
  const res = await fetch("questions.json");
  questions = await res.json();
  loadState();
  $("startBtn").addEventListener("click", startOrResume);
  $("clearHome").addEventListener("click", clearProgress);
  $("prevBtn").addEventListener("click", ()=>move(-1));
  $("nextBtn").addEventListener("click", ()=>move(1));
  $("backQuiz").addEventListener("click", ()=>show("quiz"));
  $("submitBtn").addEventListener("click", submit);
  $("printBtn").addEventListener("click", ()=>window.print());
  $("restartBtn").addEventListener("click", restart);
  renderHome();
}
function loadState(){
  try { const s=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null"); if(s && s.answers){state={...state,...s};} } catch(e){}
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function show(name){screens.forEach(s=>$(s).classList.toggle("hidden",s!==name));window.scrollTo({top:0,behavior:"smooth"});}
function answered(){return Object.keys(state.answers).filter(k=>Number.isInteger(state.answers[k])&&state.answers[k]>=1&&state.answers[k]<=5).length;}
function renderHome(){
  const has=answered()>0;
  $("startBtn").textContent=has?"继续测评 →":"开始测评 →";
  $("resumeHint").textContent=has?`已保存 ${answered()} / 200 道答案`:"答题进度自动保存在当前设备";
  $("clearHome").classList.toggle("hidden",!has);
}
function startOrResume(){if(state.completed&&state.result){renderResults(state.result);show("results");return;} show("quiz");renderQuestion();}
function renderQuestion(){
  const q=questions[state.index], n=state.index+1, count=answered();
  $("moduleName").textContent=q.module;
  $("questionNo").textContent=`第 ${n} / 200 题`;
  $("questionText").textContent=q.question;
  $("answeredCount").textContent=`已回答 ${count} 题`;
  $("percent").textContent=`${(count/200*100).toFixed(1)}%`;
  $("progressFill").style.width=`${count/200*100}%`;
  [...$("options").querySelectorAll("button")].forEach(b=>b.classList.toggle("selected",state.answers[q.id]===Number(b.dataset.score)));
  $("prevBtn").disabled=state.index===0;
  $("prevBtn").style.opacity=state.index===0?".4":"1";
  $("nextBtn").textContent=state.index===199?"检查并提交 →":"下一题 →";
  $("saveState").textContent="已自动保存到当前浏览器";
  renderModuleDots();
}
function renderModuleDots(){
  const modules=[...new Set(questions.map(q=>q.module))];
  $("moduleDots").innerHTML="";
  modules.forEach((m,i)=>{
    const ids=questions.filter(q=>q.module===m).map(q=>q.id);
    const done=ids.every(id=>state.answers[id]);
    const cur=questions[state.index].module===m;
    const b=document.createElement("button"); b.className="module-dot"+(done?" done":"")+(cur?" current":"");
    b.title=m+(done?"（已完成）":""); b.setAttribute("aria-label",m);
    b.addEventListener("click",()=>{const first=questions.findIndex(q=>q.module===m);state.index=first;saveState();renderQuestion();});
    $("moduleDots").appendChild(b);
  });
}
$("options").addEventListener("click",e=>{
  const b=e.target.closest("button[data-score]"); if(!b)return;
  const q=questions[state.index];state.answers[q.id]=Number(b.dataset.score);saveState();renderQuestion();
});
function move(delta){
  const oldModule=questions[state.index].module;
  if(delta===1 && state.index===199){renderReview();show("review");return;}
  state.index=Math.max(0,Math.min(199,state.index+delta));saveState();
  const newModule=questions[state.index].module;
  renderQuestion();
  if(delta===1 && oldModule!==newModule){$("saveState").textContent=`已完成 ${oldModule}，进入 ${newModule}`;}
}
function renderReview(){
  const missing=questions.filter(q=>!state.answers[q.id]);
  $("reviewStats").innerHTML=`<div><b>${answered()} / 200</b><br><small>已回答</small></div><div><b>${missing.length}</b><br><small>未回答</small></div><div><b>${(answered()/200*100).toFixed(1)}%</b><br><small>完成比例</small></div>`;
  $("missingList").innerHTML="";
  missing.forEach(q=>{const b=document.createElement("button");b.textContent=`第${q.id}题`;b.addEventListener("click",()=>{state.index=q.id-1;saveState();show("quiz");renderQuestion();});$("missingList").appendChild(b);});
  $("submitBtn").disabled=missing.length>0;$("submitBtn").style.opacity=missing.length>0?".45":"1";
  $("submitBtn").textContent=missing.length?`尚有 ${missing.length} 题未答`:"生成测评报告";
}
function scoreDimension(dim,scale){
  const group=questions.filter(q=>q.dimension===dim && q.scale===scale);
  const valid=group.filter(q=>Number.isInteger(state.answers[q.id]));
  const total=valid.reduce((s,q)=>s+(q.key===1?state.answers[q.id]:6-state.answers[q.id]),0);
  return {count:valid.length,total,mean:valid.length?total/valid.length:null};
}
function strength(mean){
  const d=Math.abs(mean-3);
  return d<=.20?"倾向不明显":d<=.50?"轻度倾向":d<=.90?"中等倾向":"较明显倾向";
}
function mbtiLabel(dim,mean){
  if(mean===null)return "数据不足";
  if(mean>3.2)return dim[0]+"倾向";
  if(mean<2.8)return dim[2]+"倾向";
  return "倾向不明显";
}
function calc(){
  const dims=["E/I","S/N","T/F","J/P"], big=["开放性","尽责性","外向性","宜人性","神经质"];
  const mbti={};dims.forEach(d=>{const s=scoreDimension(d,"MBTI");mbti[d]={...s,label:mbtiLabel(d,s.mean),strength:s.mean===null?"数据不足":strength(s.mean)};});
  const big5={};big.forEach(d=>{const s=scoreDimension(d,"Big5");big5[d]={...s,level:s.mean===null?"数据不足":s.mean>=3.5?"相对较高":s.mean<2.5?"相对较低":"中间范围"};});
  const letters=dims.map(d=>{const m=mbti[d].mean;if(m===null|| (m>=2.8&&m<=3.2))return "?";return m>3.2?d[0]:d[2];}).join("");
  return {mbti,big5,type:letters.includes("?")?null:letters,partial:letters,date:new Date().toLocaleString("zh-CN")};
}
function submit(){
  const missing=questions.filter(q=>!state.answers[q.id]);if(missing.length){renderReview();return;}
  const result=calc();state.completed=true;state.result=result;saveState();renderResults(result);show("results");
}
function barHTML(label,mean,description){
  if(mean===null)return `<div class="bar-row"><div class="bar-top"><b>${label}</b><span>数据不足</span></div></div>`;
  const pct=Math.max(0,Math.min(100,mean/5*100));
  return `<div class="bar-row"><div class="bar-top"><b>${label}</b><span>${mean.toFixed(2)} / 5</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><div class="bar-sub">${description}</div></div>`;
}
function renderResults(r){
  $("reportDate").textContent=`完成时间：${r.date} · 已完成200/200题`;
  const type=r.type||r.partial;
  $("typeHero").innerHTML=`<div class="type-code">YOUR EXPLORATORY PROFILE</div><h2>${type}</h2><p>${r.type?`探索性类型代码：${r.type}。`:`部分偏好：${r.partial}。至少一个维度接近中点，因此不强制生成完整四字母类型。`} 该结果表示本题库规则下的偏好线索，不是固定人格标签。</p>`;
  const mbtiInfo={
   "E/I":["E 外向","I 内向"],"S/N":["S 感觉","N 直觉"],"T/F":["T 思考","F 情感"],"J/P":["J 判断","P 知觉"]
  };
  $("mbtiBars").innerHTML=Object.entries(r.mbti).map(([d,v])=>barHTML(`${mbtiInfo[d][0]} ↔ ${mbtiInfo[d][1]}`,v.mean,`${v.label} · ${v.strength} · 有效题数 ${v.count}/40`)).join("");
  const b5Explain={
   "开放性":["探索新想法、审美与抽象议题的兴趣","可利用好奇心拓宽知识与方法","留意想法发散后如何转化为行动"],
   "尽责性":["组织、可靠、目标坚持与自我管理倾向","有助于持续推进和兑现承诺","避免把灵活性误认为缺乏责任"],
   "外向性":["社交活跃、表达与互动寻求倾向","可能更容易从交流中获得刺激","也要根据任务安排独处恢复时间"],
   "宜人性":["合作、体谅、信任与人际协调倾向","有助于建立支持性合作关系","在照顾他人时保留合理边界"],
   "神经质":["对压力和负性情绪的敏感程度","觉察压力信号有助于提前调节","高分不等于疾病；可练习恢复与求助策略"]
  };
  $("big5Bars").innerHTML=Object.entries(r.big5).map(([d,v])=>barHTML(d,v.mean,`${v.level} · ${b5Explain[d][0]}；${b5Explain[d][1]}；注意：${b5Explain[d][2]}`)).join("");
  renderTypeAnalysis(r);
  renderIntegrated(r);
}
function renderTypeAnalysis(r){
  const names=["E/I","S/N","T/F","J/P"], cards=[];
  names.forEach(d=>{
    const v=r.mbti[d], meaning={
      "E/I":v.mean===null?"数据不足":v.mean>3.2?"更常通过互动、表达和外部活动整理思路":v.mean<2.8?"更常通过独立思考、安静环境和少量深入交流恢复精力":"两种方式可能随情境切换，单一方向不突出",
      "S/N":v.mean===null?"数据不足":v.mean>3.2?"较常从事实、经验、细节和可操作步骤进入问题":v.mean<2.8?"较常关注模式、概念、联系和潜在可能": "具体信息与抽象可能性两种偏好较均衡",
      "T/F":v.mean===null?"数据不足":v.mean>3.2?"判断时较常强调逻辑一致性、原则和可检验标准":v.mean<2.8?"判断时较常考虑价值、关系影响和具体处境":"逻辑标准与人际价值可能随情境灵活权衡",
      "J/P":v.mean===null?"数据不足":v.mean>3.2?"较偏好计划、结构、阶段目标和较早定案":v.mean<2.8?"较偏好弹性、探索、信息开放和根据变化调整":"结构与弹性偏好较均衡"
    };
    cards.push(`<article class="analysis-card"><h3>${d} · ${v.label}（${v.mean===null?"—":v.mean.toFixed(2)}）</h3><p>${meaning[d]}。该倾向不代表能力高低，也可能随任务角色变化。</p></article>`);
  });
  if(r.type){
    const p=typeProfiles[r.type];
    const fields=["核心人格倾向","典型认知偏好","日常行为与优势","潜在局限","人际互动特点","学习与工作偏好","压力下的可能表现"];
    cards.push(`<article class="analysis-card"><h3>${r.type} 类型探索</h3><p>${p.join("。")}。</p></article>`);
  }else{
    cards.push(`<article class="analysis-card"><h3>类型解释提示</h3><p>由于至少一个维度处于中间区间，本报告不套用完整16型固定描述。建议优先参考上方四维度分数，并在不同生活场景中继续观察。</p></article>`);
  }
  $("typeAnalysis").innerHTML=`<div class="analysis-grid">${cards.join("")}</div>`;
}
function renderIntegrated(r){
  const get=d=>r.mbti[d].mean;
  const b=d=>r.big5[d].mean;
  const bullets=[
   ["认知与信息处理",get("S/N")===null?"该维度数据不足，暂不作方向判断。":get("S/N")>3.2?"结果更偏向具体事实与经验导向，可在需要创新时刻意补充趋势和整体模式。":get("S/N")<2.8?"结果更偏向模式与可能性导向，可在落地时补充事实核对和执行细节。":"具体信息与抽象模式的偏好较均衡，可按任务切换。"],
   ["决策方式",get("T/F")===null?"该维度数据不足。":get("T/F")>3.2?"更常以逻辑一致性和可检验标准作为判断起点，同时可检查决策对人的影响。":get("T/F")<2.8?"更常把价值与具体处境纳入判断，同时可补充明确标准和证据核对。":"逻辑标准与关系价值的权衡较均衡。"],
   ["人际互动",get("E/I")===null?"该维度数据不足。":get("E/I")>3.2?"互动和交流可能帮助你整理思路；可主动留出安静复盘时间。":get("E/I")<2.8?"独立思考和少量深入交流可能更适合你；重要协作中可提前表达进度。":"你可能根据熟悉程度和情境在互动与独处间切换。"],
   ["工作组织",get("J/P")===null?"该维度数据不足。":get("J/P")>3.2?"较偏好计划与阶段目标；面对变化时可预留调整空间。":get("J/P")<2.8?"较偏好弹性与探索；可用里程碑和收尾清单保证落地。":"结构化安排与灵活调整都可能是可用策略。"],
   ["情绪与压力",b("神经质")===null?"大五神经质数据不足。":b("神经质")>=3.5?"自评显示对压力或负性情绪较敏感，可提前识别压力源、分段处理并使用稳定的恢复方式。":b("神经质")<2.5?"自评显示情绪反应相对平稳；仍建议留意长期累积压力和身体信号。":"压力敏感度处于本工具中间范围，可观察不同情境下的变化。"],
   ["学习习惯",b("开放性")===null?"开放性数据不足。":b("开放性")>=3.5?"较高的探索兴趣可支持跨领域学习；建议配合阶段成果避免只停留在探索。":b("开放性")<2.5?"熟悉、具体的学习路径可能更顺手；可逐步安排低风险的新主题尝试。":"探索兴趣处于中间范围，可按学习目标选择熟悉路径或新领域。"],
   ["合作与发展",b("宜人性")===null?"宜人性数据不足。":b("宜人性")>=3.5?"合作与体谅可能是重要资源；在支持他人时也要明确自身边界。":b("宜人性")<2.5?"你可能更重视直接表达和独立立场；可增加主动确认对方理解的步骤。":"合作与直接表达可能较灵活，需结合具体关系调整。"]
  ];
  $("integrated").innerHTML=`<div class="analysis-grid">${bullets.map(([h,p])=>`<article class="analysis-card"><h3>${h}</h3><p>${p}</p></article>`).join("")}</div>`;
  const dev=[];
  const vals=Object.entries(r.mbti).filter(([d,v])=>v.mean!==null).sort((a,b)=>Math.abs(a[1].mean-3)-Math.abs(b[1].mean-3));
  if(vals.length)dev.push(`优先观察相对接近中点的维度（${vals.slice(0,2).map(x=>x[0]).join("、")}）：在不同情境中记录自己更自然的做法，而不是急于选择标签。`);
  if(b("尽责性")!==null&&b("尽责性")<2.5)dev.push("尝试把长期目标拆成短周期任务，并使用简单清单或固定复盘时间支持收尾。");
  if(b("尽责性")!==null&&b("尽责性")>=3.5)dev.push("保持可靠执行的同时，为临时变化预留缓冲，避免计划过满。");
  if(b("神经质")!==null&&b("神经质")>=3.5)dev.push("建立个人压力预警清单，安排睡眠、运动、休息和必要的社会支持；如持续困扰，可寻求专业帮助。");
  if(b("开放性")!==null&&b("开放性")>=3.5)dev.push("为探索设定明确产出，例如每周完成一个小作品、总结或可验证的实验。");
  dev.push("将本报告视为假设而非定论：结合真实经历、他人反馈和长期观察，判断哪些描述确实适用。");
  $("development").innerHTML=`<ul>${dev.map(x=>`<li>${x}</li>`).join("")}</ul>`;
}
function clearProgress(){if(confirm("确定清除本设备保存的所有答题记录吗？此操作无法撤销。")){localStorage.removeItem(STORAGE_KEY);state={answers:{},index:0,completed:false,result:null};renderHome();}}
function restart(){if(confirm("重新测评将清除当前答案，确定继续吗？")){localStorage.removeItem(STORAGE_KEY);state={answers:{},index:0,completed:false,result:null};renderHome();show("home");}}
init().catch(err=>{document.getElementById("app").innerHTML="<div class='panel'>题库加载失败，请通过本地服务器打开项目，而不是直接双击HTML文件。</div>";console.error(err);});
