---
item_id: 'visual_probe_20261031_three.02_eezybeef_classic'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 800, 罐头装经典调味合成肉糜; 带肉类标记与 FOOD / PROCESSED_FOOD / TREAT 三类, 开罐即食, 也可按描述拌饭或夹面包, 不过本 mod 没有加对应配方'
    source: '据 ItemCatalog.cs:369-375、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 31, 2×2 罐头, 顾客买走后按原版 FOOD 结算'
    source: '据 ItemCatalog.cs:369-373、ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '退役: SpawnWeight 为 0, 不进任何商贩报价池, F9 调试菜单也不列出; 只保留在物品目录与旧存档里'
    source: '据 ItemCatalog.cs:363、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: 'Registry 遍历 Definitions 时不过滤 Retired, 因此这件仍能被目录解析、被旧档读回; 退役后唯一的正常出现方式就是旧档里已经买到的那几罐(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.03_eezybeef'
  - 'visual_probe_20261031_three.03_eezybeef_real'
  - 'visual_probe_20261031_three.01_allfoods_meatworld'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
notes: '价格 31, 占 2×2 格(宽 2 × 高 2), 热量 800, 罐头肉类(Canned=true, Meat=true); 字面量 Weight 12, 退役后刷出权重为 0. Chill=false. 轻松牛肉三件里唯一同时是罐头肉糜的, 已退役; 现役的 03_eezybeef_real 是蛋白块版本(据 ItemCatalog.cs:362-380、ItemDef.cs:43-53).'
---
