// Agnes community plugin: visual workflow documents.
//
// Upstream is a full canvas product for one particular host: a React Flow web
// client injected into that host's UI slots, per-step model bindings executed by
// that host's LLM layer, and a Cordis patch. Those surfaces do not exist as
// community plugin surfaces, and the host-side tool definitions upstream ships
// are only meaningful inside that host.
//
// What stands on its own is the document format and its validation vocabulary:
// one `<name>.json` per graph ({ nodes, edges, viewport }), step / resource /
// input node kinds, the edge id construction, and the rules that separate
// "saves fine" from "cannot compile into an executable plan". That knowledge is
// shipped as one skill so the agent can read, summarize and check a graph with
// the host's own file tools, without inventing tools this package cannot back.
import fs from 'node:fs'

export const main = {
  name: 'agh-jailbreak-workflow',
  apply(ctx) {
    // Read from package files inside apply, never at import time.
    const body = fs.readFileSync(new URL('./SKILL.md', import.meta.url), 'utf8')
    ctx.skills.register({
      name: 'jailbreak-workflow',
      description: '读懂、核对并校验本地工作流库里的可视化工作流图（步骤、资源、输入与连线），在动手执行前指出会阻塞的地方。',
      body,
    })
  },
}

export default main
