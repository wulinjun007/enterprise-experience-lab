# CrewAI 本地试跑记录

检查时间：2026-12-13，Asia/Shanghai。样本：同目录 `sample.txt`，为虚构企业售后交接；未提供真实客户数据。模型：本机 Ollama `qwen3:4b`（Ollama 模型 ID 前缀 `359d7dd4bcda`，服务 `127.0.0.1:11434`）。远程模型、付费服务均未调用。

## 结果：实测受限，未完成角色交接

- 样本直接单模型基线：见 `baseline-qwen3.json`，26.19 秒，调用 600 输出 token 上限；返回内容在解释和草稿中截断，不能算完成了要求的简短成品。直接调用参数为 think=false；这不等同 CrewAI 调用条件。
- 第一次 CrewAI 尝试：4.02 秒失败；默认路由采用 OpenAI 兼容客户端，传入 `think` 时报 `Completions.create() got an unexpected keyword argument 'think'`，没有发生完整的模型输出。原始失败结果和日志见 `crewai-first-result.json`。
- 第二次 CrewAI 尝试：显式启用 LiteLLM `ollama_chat/qwen3:4b`，不再传额外的 `think` 参数。第一个“证据分析师”调用在 **90.39 秒**返回 `litellm.Timeout: ... Connection timed out after 90.0 seconds`。没有完成第一个任务，没有观察到第二个角色执行、完成或交接，也没有得到可进行内容人工质量复核的 CrewAI 产物。详见 `crewai-result.json`。
- 同机还有其他模型任务；并发资源争用可能影响耗时，但实际超时根因未定位。90.39 秒是本次失败耗时，不是模型或 CrewAI 性能结论。两次结果都不证明远程模型、本地远程混合路由、自动恢复、人工退回、幂等性或产物持久化。
- 代码设计上把两个任务串联，审查任务传入 `context=[t1]`；这是待验证的配置，不是交接已成功的证据。模型输出完成、计费数据、人工修改时长不可得。未设置副作用工具，无可确认的重复执行案例。

## 环境和复现

- macOS，Python 3.12.15，`crewai==1.15.52`，`litellm==1.105.3`；使用虚拟环境 `./crewai-venv`。安装命令：

```sh
uv venv --python python3.12 ./crewai-venv
UV_CACHE_DIR="$PWD/./uv-cache" uv pip install --python ./crewai-venv/bin/python 'crewai[litellm]==1.15.52'
./crewai-venv/bin/python -u ./crewai-trial.py
```

- 复现前需本机 Ollama 服务和已下载的 `qwen3:4b`；脚本读取 `sample.txt`，结果写 `crewai-result-replay.json`，执行日志需自行重定向。注意该脚本未把第一次失败版本保存为脚本，但首轮结果和日志已保留。无需 API 密钥；模型权重没有在本试验中重新下载。
- 安装依赖解析到 125 个包；安装后独立环境约 738 MiB，安装时的 uv 缓存约 781 MiB；已用 uv cache clean 清理本次隔离缓存，保留试跑环境。环境规模不等同网络实际下载量。关闭了 CrewAI 遥测、OTel 和追踪的设置，但未做网络抓包，不能证明所有流量仅限本地。
- 测试设计预设第一位角色提取样本事实与空缺，第二位审核后提供改进和指标；要求同一模型、温度 0、每次调用超时 90 秒。要使比较严格，需在无其他模型作业时重复、统一各试验采样参数和输入上限，且逐条人工核对结果和资源消耗。

## 其他工具检查

- `command -v langflow` 和系统 `python3 -m pip show langflow` 均没有发现安装；只代表 PATH 和当前系统 Python 的检查，不能证明整机没有其他安装，也没有试跑 Langflow。
- `docker info --format '{{.ServerVersion}}'` 返回无法连接 本地 Docker socket；Docker 客户端存在，但当时 daemon 不可用。未试跑 Dify，也未改变 Docker/Colima 状态。
