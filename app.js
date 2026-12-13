'use strict';
const flowData = {
  normal: {nodes:['任务与授权','整理原始证据','生成候选方案','人工审核','试点与复盘'],highlight:4,kind:'flag',title:'正常执行',description:'设定任务编号、输入版本与验收口径；每一步保存来源和产物。人工审核后进入试点，记录实际结果与修改。'},
  timeout: {nodes:['任务与授权','整理原始证据','模型调用超时','保留检查点','有限重试或转人工'],highlight:2,kind:'warn',title:'模型超时',description:'保存已完成的输入、日志与产物；记录未完成步骤。根据任务编号检查是否已有结果，避免重复执行，再有限重试或转交人工。'},
  reject: {nodes:['任务与授权','生成候选方案','人工审核退回','附原因与版本','修改后重新审核'],highlight:2,kind:'warn',title:'人工退回',description:'保留原始版本与审核意见，明确被退回项和修改人；修订后重新审核，不覆盖旧记录，也不自动进入试点。'}
};
const track=document.querySelector('#flow-track');
const detail=document.querySelector('#flow-detail');
function renderFlow(key){const flow=flowData[key];track.replaceChildren();flow.nodes.forEach((name,index)=>{const node=document.createElement('div');node.className='flow-node'+(index===flow.highlight?' '+flow.kind:'');const number=document.createElement('span');number.textContent=String(index+1).padStart(2,'0');const label=document.createElement('strong');label.textContent=name;node.append(number,label);track.append(node)});const strong=document.createElement('strong');strong.textContent=flow.title+' · ';detail.replaceChildren(strong,document.createTextNode(flow.description));document.querySelectorAll('[data-flow]').forEach(button=>{const active=button.dataset.flow===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))})}
document.querySelectorAll('[data-flow]').forEach(button=>button.addEventListener('click',()=>renderFlow(button.dataset.flow)));renderFlow('normal');
const repoList=document.querySelector('#repo-list');const repoMeta=document.querySelector('#repo-meta');
function clean(value){return typeof value==='string'?value:''}
function renderRepos(data){
 const repos=Array.isArray(data)?data:(data.repos||data.repositories||[]); repoList.replaceChildren();
 if(!repos.length){repoList.textContent='研究数据尚未载入。请在本地 HTTP 服务中打开，并确认 repos-data.json 存在。';return}
 repoMeta.textContent='检索日期：2026-12-13（北京时间）｜详见完整研究记录；每项固定提交及证据状态列于下方。';
 repos.forEach((repo,index)=>{
  const card=document.createElement('article');card.className='repo-card';
  const head=document.createElement('header'),h=document.createElement('h3'),link=document.createElement('a');
  const url=clean(repo.url);link.textContent=(index+1)+'. '+clean(repo.repo||repo.name);
  if(/^https:\/\/github\.com\//.test(url)){link.href=url;link.target='_blank';link.rel='noopener noreferrer'}h.append(link);
  const score=document.createElement('span');score.className='repo-score';score.textContent=repo.total!=null?String(repo.total)+' / 100':'';head.append(h,score);
  const text=document.createElement('p');text.textContent=clean(repo.mechanism);card.append(head,text);
  const scores=document.createElement('p');scores.textContent='分项（业务 / 协同 / 追踪 / 维护）：'+(repo.scores||[]).join(' / ')+'；Stars：'+(repo.stars??'待核验');card.append(scores);
  const diagram=document.createElement('div');diagram.className='repo-diagram';diagram.setAttribute('aria-label','机制示意');
  (repo.stages||[]).forEach((stage,i)=>{const box=document.createElement('span');box.textContent=stage;diagram.append(box);if(i<repo.stages.length-1){const arrow=document.createElement('i');arrow.textContent='→';arrow.setAttribute('aria-hidden','true');diagram.append(arrow)}});card.append(diagram);
  const caption=document.createElement('p');caption.className='diagram-caption';caption.textContent='机制示意 · 根据固定版本资料重绘，并非截图或实测流程';card.append(caption);
  const extras=document.createElement('details'),summary=document.createElement('summary');summary.textContent='展开配置、验证与证据';extras.append(summary);
  for(const [label,key] of [['客户端','client'],['模型位置与配置','model'],['交接','handoff'],['数据与产物','storage'],['许可','license'],['证据状态','status'],['前提','prerequisites'],['启动或安装指令','command'],['样题验证','verification']]){if(repo[key]){const p=document.createElement('p');p.textContent=label+'：'+(typeof repo[key]==='string'?repo[key]:JSON.stringify(repo[key]));extras.append(p)}}
  const version=document.createElement('p');version.textContent='核验提交：'+clean(repo.version||repo.sha);extras.append(version);
  if(/^https:\/\/github\.com\//.test(clean(repo.evidence))){const p=document.createElement('p'),a=document.createElement('a');a.textContent='查看固定提交的一手资料 ↗';a.href=repo.evidence;a.target='_blank';a.rel='noopener noreferrer';p.append(a);extras.append(p)}
  card.append(extras);repoList.append(card)
 })
}
fetch('repos-data.json').then(response=>{if(!response.ok)throw new Error('HTTP '+response.status);return response.json()}).then(renderRepos).catch(()=>{repoList.textContent='工具研究数据暂不可用。请通过本地 HTTP 服务打开页面，并确认 repos-data.json 与页面位于同一目录。'});
