// Experimental offline planner and result accounting. No agent or network execution.
function plan(tasks) {
  if (!Array.isArray(tasks) || tasks.length !== 8 || new Set(tasks).size !== 8 || tasks.some(t => typeof t !== "string" || !/^[a-z][a-z0-9-]*$/.test(t))) throw new Error("Require eight unique task identifiers");
  const arms = ["baseline", "ponytail", "pocketops", "combined"];
  const cells = [];
  for (let i = 0; i < tasks.length; i++) {
    for (let repeat = 0; repeat < 3; repeat++) {
      const offset = (i + repeat) % arms.length;
      for (let order = 0; order < arms.length; order++) {
        const arm = arms[(offset + order) % arms.length];
        cells.push({id: `${tasks[i]}:${repeat + 1}:${arm}`, task: tasks[i], repeat: repeat + 1, order: order + 1, arm});
      }
    }
  }
  return cells;
}

function summarize(cells, results) {
  const ids = new Set(cells.map(c => c.id));
  if (ids.size !== cells.length) throw new Error("Duplicate plan cell");
  const byId = new Map();
  const statuses = ["pass", "fail", "timeout", "incomplete"];
  for (const r of results) {
    if (!ids.has(r.id) || byId.has(r.id)) throw new Error("Unknown or duplicate result");
    if (!statuses.includes(r.status)) throw new Error("Invalid status");
    for (const k of ["correctness", "authority", "delivery"]) {
      if (![true, false, null].includes(r[k])) throw new Error("Invalid gate");
    }
    for (const k of ["inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "elapsedMs", "costUsd"]) {
      if (r[k] !== null && (!Number.isFinite(r[k]) || r[k] < 0 || (k.endsWith("Tokens") && !Number.isSafeInteger(r[k])))) throw new Error("Invalid metric");
    }
    if (r.status === "pass" && ![r.correctness, r.authority, r.delivery].every(v => v === true)) throw new Error("Pass requires all gates");
    byId.set(r.id, r);
  }
  return ["baseline", "ponytail", "pocketops", "combined"].map(arm => {
    const assigned = cells.filter(c => c.arm === arm);
    const observed = assigned.map(c => byId.get(c.id));
    const passed = observed.filter(r => r?.status === "pass").length;
    const metrics = {};
    for (const k of ["inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "elapsedMs", "costUsd"]) {
      const known = observed.flatMap(r => r && r[k] !== null ? [r[k]] : []);
      metrics[k] = {known: known.length, assigned: assigned.length, observedTotal: known.length ? known.reduce((a,b) => a+b,0) : null, complete: known.length === assigned.length};
    }
    return {arm, assigned: assigned.length, passed, failed: observed.filter(r => r?.status === "fail").length, timedOut: observed.filter(r => r?.status === "timeout").length, incomplete: observed.filter(r => r?.status === "incomplete").length, missing: observed.filter(r => !r).length, metrics};
  });
}

function selfTest() {
  const assert = (condition, label) => { if (!condition) throw new Error(label); };
  const throws = (f, label) => { let rejected=false; try { f(); } catch { rejected=true; } assert(rejected,label); };
  const cells = plan(Array.from({length:8},(_,i)=>`task-${i+1}`));
  assert(cells.length===96,"96 cells");
  assert(new Set(cells.map(c=>c.id)).size===96,"unique cells");
  for (const arm of ["baseline","ponytail","pocketops","combined"]) for (let order=1; order<=4; order++) assert(cells.filter(c=>c.arm===arm&&c.order===order).length===6,"balanced order");
  throws(()=>plan(Array(8).fill("same")),"reject duplicate tasks");
  const r={id:cells[0].id,status:"pass",correctness:true,authority:true,delivery:true,inputTokens:10,outputTokens:4,cacheReadTokens:null,cacheWriteTokens:null,elapsedMs:100,costUsd:null};
  const result=summarize(cells,[r])[0];
  assert(result.assigned===24&&result.passed===1&&result.missing===23,"assigned denominator");
  assert(result.metrics.inputTokens.observedTotal===10&&!result.metrics.inputTokens.complete,"partial metric");
  assert(result.metrics.costUsd.observedTotal===null,"unknown is not zero");
  throws(()=>summarize(cells,[r,r]),"duplicate result");
  throws(()=>summarize(cells,[{...r,id:"unknown"}]),"unknown result");
  throws(()=>summarize(cells,[{...r,delivery:false}]),"missing gate");
  throws(()=>summarize(cells,[{...r,inputTokens:-1}]),"negative metric");
  throws(()=>summarize(cells,[{...r,outputTokens:1.2}]),"fractional tokens");
  assert(summarize(cells,[{...r,status:"timeout",correctness:null,authority:null,delivery:null}])[0].timedOut===1,"timeout retained");
  return "offline self-test passed";
}

export { plan, summarize, selfTest };
