---
item_id: 'visual_probe_20261031_three.drink_ext_15'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 80, 无酒精, 走 FoodItemHelper.InitFoodItem; Canned=false 只是说初始化时不按罐头处理'
    source: '据 AdditionalDrinkCatalog.cs:301-312、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '铝罐音效: AudioKind=2, 建物品时走 InitAluminumCan, 拿起放下是铝罐声; 这是本批唯一一件音频不是玻璃的饮品'
    source: '据 AdditionalDrinkCatalog.cs:307、ItemCatalog.cs:2083-2098'
  - type: 'limit'
    text: '咖啡因只是文案: ItemDef 没有咖啡因、时长或代谢字段, 提神饮和普通软饮在数据上完全一样, 喝下去只有 80 卡'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2051-2071'
  - type: 'sell'
    text: '两个来源: 顾玉京的软饮池(单趟最多 4 件)与商贩替换的 1% 扩展饮品分支; 权重 1, 无酒精不加成'
    source: '据 NpcStock.cs:24-29,57-59、NpcOrdinaryPool.cs:8-19、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池的软饮之一, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '扩展软饮要先过 1% 判定才进入候选, 再按权重 1 抽取; 只换顾客带来的单件原版食品(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_16'
  - 'visual_probe_20261031_three.drink_ext_23'
  - 'visual_probe_20261031_three.drink_02'
notes: '价格 45, 占 1×2 格(宽 1 × 高 2), 热量 80, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=2(铝罐). 名称与描述来自 zh.csv:217-218. 与轨道冰镇酸梅汤同为 80 卡, 贵 3 元; 在本批七款软饮里价位第三低, 高于 β-谷物奶茶与酸梅汤(据 AdditionalDrinkCatalog.cs:293-314、ItemDef.cs:43-53).'
---
