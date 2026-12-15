---
item_id: 'bg_dream_dust_night'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '伪装成普通梦尘：克隆原版 nightmare_dust 模板后，复制原版 dream_dust 的名称、描述，并使用 mod 的 dream_dust 立绘与 1×1 占格，单价写 0；mod 没有另外挂使用回调。'
    source: '据 DreamDisguise.cs:40,171-218'
  - type: 'process'
    text: '成分写入：套用 street standard 梦尘基础配方、主成分设为 nightmare_extract，再清空所有液体，只写入 2ml 梦魇帽菇萃取液（nightmare_extract）；检测时按 dream_dust 的扫描器键读出 nightmare_extract。'
    source: '据 DreamDisguise.cs:219-260,269-301'
  - type: 'story'
    text: '卡特尔第二环结算时和 2500 信用点一起整批发 10 件；接头人说化学家做了很多实验级梦尘，还在客户的货里掺了纯毒梦尘，导致卡特尔声誉大跌、对梦尘需求近乎归零.'
    source: '据 CartelArc.cs:380-419,451-462,723-744;Localization/zh.csv:1481-1485'
sources:
  - source: '卡特尔第二环结算'
    detail: '完成第二环羁押化学家任务 7 天后接头人上门结算（CartelStage 4）：选继续第三环或拒绝，都会调用 PayStage(2500, "bg_dream_dust_night", 10)，发 2500 信用点 + 10 件，每件标记 owned 后放前柜台，放不下进背包；选拒绝还会在次日把 ChemistStage 置 1，让化学家上门求助.(据 CartelArc.cs:614-648,380-419,451-462,723-744)'
    probability: '固定 10 件（继续或拒绝都给）'
related:
  - 'bg_dream_dust_oxy'
  - 'bg_prayer_beads'
  - 'bg_purple_pheromone'
notes: '价格 0，占 1×1 格；与 bg_dream_dust_oxy 同名同图标但 id 与主成分不同；每件 unitCount 固定为 1，整批是 10 个独立物品；名称与描述来自原版 dream_dust，未使用本地化里另写的 bg_item_dream_night_name/desc；旧存档可用 RepairAll 按 id 重写液体标签.(据 DreamDisguise.cs:48-101,103-135,189-213;Localization/zh.csv:1521-1522)'
---
