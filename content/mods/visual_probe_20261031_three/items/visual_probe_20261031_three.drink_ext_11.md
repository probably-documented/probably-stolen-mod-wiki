---
item_id: 'visual_probe_20261031_three.drink_ext_11'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当烈酒喝: 酒精等级 4, 热量 0, 走 InitAlcohol; 「蜂蜜风味」只落在描述里, 酒精初始化只收等级, 不记录甜度或糖分'
    source: '据 AdditionalDrinkCatalog.cs:235-240、ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '冷藏与音效: Chill=true, 补丁接手后能进冰箱; AudioKind=1 是玻璃瓶音效. 1×2 的占格在 4 度烈酒里算紧凑, 柜台上比 2×3 的酒省位置'
    source: '据 AdditionalDrinkCatalog.cs:238-245、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '酒类上限: 它算在饮冰室的酒里, 顾玉京一趟最多摆 3 件酒; 抽满 3 件后即使还有空位也不会再出酒'
    source: '据 NpcStock.cs:28-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 只有 1% 的扩展饮品分支会抽到扩展酒; 命中后按权重 1.18 与其余扩展饮竞争, 比同权重的软饮略占优'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:453-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '与另外 11 款扩展酒同池, 每趟最多上 3 件酒; 买入修正 -9, 赠出桂花糕后 -18, 整摊买下按 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Highland Honey Whisky」刷一件; 定义未退役才有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-121)'
related:
  - 'visual_probe_20261031_three.drink_ext_10'
  - 'visual_probe_20261031_three.drink_18'
  - 'visual_probe_20261031_three.drink_27'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 188, 占 1×2 格(宽 1 × 高 2), 热量 0, 酒精等级 4, 非罐头非肉类, 商贩池字面量权重 1(酒精 1.18); Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:211-212. 188 元是本批最贵的一件, 与高地轨道单麦威士忌、V 夜之城特调鸡尾酒同价; 在扩展酒里只低于礼盒版波本 500、月港干邑 380 与金陵桂花酿 258(据 AdditionalDrinkCatalog.cs:227-248、ItemDef.cs:43-53).'
---
