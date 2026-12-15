---
item_id: 'bg_dream_dust_oxy'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '伪装成普通梦尘：克隆原版 nightmare_dust 模板后，把名称、描述换成原版 dream_dust 的文案，立绘与占格换成 mod 的 dream_dust（1×1），单价写 0；mod 只改外观和成分，没有另挂使用回调。'
    source: '据 DreamDisguise.cs:32,171-218'
  - type: 'process'
    text: '成分写入：先套 street standard 梦尘基础配方并设主成分为 nomore，随后清空所有液体，只写入 2ml 奥克莫西溶液（nomore）；送检/扫描看到的是 nomore，不是普通梦尘。'
    source: '据 DreamDisguise.cs:219-260,269-301'
  - type: 'story'
    text: '卡特尔第一环结算时和 2000 信用点一起整批发 20 件；接头人对话里说那名化学家还造了能让人戒毒瘾的梦尘。'
    source: '据 CartelArc.cs:343-378,451-462,723-744;Localization/zh.csv:1475-1478'
sources:
  - source: '卡特尔第一环结算'
    detail: '销赃人开局信用点首次达到 8000 后卡特尔接头人次日上门；接受第一环后当晚派人成功羁押化学家，7 天后接头人来结算（CartelStage 2）：无论选继续还是拒绝，都会调用 PayStage(2000, "bg_dream_dust_oxy", 20)，发 2000 信用点 + 20 件，每件都标记 owned 并放到前柜台，放不下进背包.(据 CartelArc.cs:65-78,614-648,343-378,451-462,723-744)'
    probability: '固定 20 件（继续或拒绝都给）'
related:
  - 'bg_dream_dust_night'
  - 'bg_prayer_beads'
  - 'bg_purple_pheromone'
notes: '价格 0，占 1×1 格；批量发的是 20 个独立物品，每件 unitCount 固定为 1；名称与描述取自原版 dream_dust（数据里叫「一小瓶“梦尘”」），没有使用本地化里另写的 bg_item_dream_oxy_name/desc；旧存档已有梦尘可用 RepairAll 按 id 重写液体标签（目标液体写 2、其余写 0）.(据 DreamDisguise.cs:48-101,103-135,189-213;Localization/zh.csv:1519-1520)'
---
