import os
os.environ['OTEL_SDK_DISABLED'] = 'true'
os.environ['CREWAI_TELEMETRY_DISABLED'] = 'true'
os.environ['DO_NOT_TRACK'] = '1'
from crewai import Agent, Task, Crew, Process, LLM
from pathlib import Path
import json, time, traceback, importlib.metadata

sample=Path(__file__).with_name('sample.txt').read_text(encoding='utf-8')
llm=LLM(model='ollama_chat/qwen3:4b', is_litellm=True, base_url='http://127.0.0.1:11434', temperature=0, max_tokens=500, timeout=90)
analyst=Agent(role='证据分析师', goal='根据输入提取事实和未证实事项', backstory='只陈述材料明确说明的事实，不编造数据。/no_think', llm=llm, verbose=True, allow_delegation=False, max_iter=1)
reviewer=Agent(role='服务设计审查员', goal='根据分析审查交接问题并提出验证方式', backstory='检查证据，区分假设及数据空缺，不承诺真实收益。/no_think', llm=llm, verbose=True, allow_delegation=False, max_iter=1)
t1=Task(description='对以下虚构样本列出可证实的事实、未提供的数据，明确一条交接问题。不要虚构效果。请用中文，少于200字。/no_think\n'+sample, expected_output='中文事实、未知事项和交接问题。', agent=analyst)
t2=Task(description='审阅上一位证据分析师的交接结果，并提出一项小范围改进、验证指标和一个关键风险。严格区分事实和建议，不得编造收益。请用中文，少于220字。/no_think', expected_output='中文问题、改进、指标、风险。', agent=reviewer, context=[t1])
crew=Crew(agents=[analyst,reviewer], tasks=[t1,t2], process=Process.sequential, verbose=True, memory=False, share_crew=False)
start=time.monotonic()
try:
 result=crew.kickoff()
 data={'crewai_version':importlib.metadata.version('crewai'),'litellm_version':importlib.metadata.version('litellm'),'model':'ollama_chat/qwen3:4b','endpoint':'http://127.0.0.1:11434','elapsed_seconds':round(time.monotonic()-start,2),'task1':str(t1.output),'task2':str(t2.output),'result':str(result),'error':None}
except Exception as e:
 data={'elapsed_seconds':round(time.monotonic()-start,2),'error':repr(e),'traceback':traceback.format_exc()}
Path(__file__).with_name('crewai-result-replay.json').write_text(json.dumps(data,ensure_ascii=False,indent=2), encoding='utf-8')
print('\n--- RESULT ---\n'+json.dumps(data,ensure_ascii=False,indent=2))
