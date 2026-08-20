import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "新生儿护理";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "newborn_care",
    description: "新生儿护理：按参数返回明确建议（医学内容请遵医嘱）。",
    parameters: {"days":{"type":"number","description":"出生天数（0-28），默认1"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const days = Number(a.days || 1);
  const tips = [];
  if (days <= 7) tips.push("脐带：保持干燥，每日碘伏消毒，脱落前避免浸水");
  if (days <= 3) tips.push("黄疸：生理性黄疸出生2-3天出现，观察巩膜/肤色，异常嗜睡拒奶及时就医");
  tips.push("喂养：按需哺乳，新生儿每2-3小时一次，观察尿量≥6次/天");
  tips.push("睡眠：仰卧睡姿防窒息，床上不放软枕毛绒玩具");
  tips.push("体温：维持室温24-26°C，衣物比成人多一层即可");
  return { output: { days, tips, note: "新生儿护理要点（出生0-28天）。黄疸加重、喂养差、发热等异常立即就医。" } };
})(args),
  }));
}

export { apply, inject, name };
