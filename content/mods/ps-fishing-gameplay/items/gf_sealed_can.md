---
item_id: 'gf_sealed_can'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'mod'
    text: '旧存档兼容：旧档里已经存在的实体保留原 id、名称与 2×3 外观，直接按当前定义载入；新版本不会再把任何鱼放进它里面'
    source: '据 Fishing.Items.equipment.json:245-260; Fishing.Gameplay.metadata.json:3201-3266'
  - type: 'process'
    text: '旧版用途（已停用）：当年是 6×4 的腌制容器，放任意鱼肉 1–99 份加盐 1–2 份，最多再补 1 份超盐，产出腌制鱼肉并保留 80% 重量、品质阈值 3、价值加成 25%；这段配方只留在旧素材快照里'
    source: '据 TackleShop.assets.fish_processing.json:204-247'
  - type: 'limit'
    text: '当前产出为零：运行定义关闭 ExchangeEnabled、SellerIds 为空、DropChance 为 0，渔具铺货架、加工台配方、赛事奖励和远洋打捞表里都查不到它'
    source: '据 Fishing.Gameplay.metadata.json:3246-3266; TackleShop/Runtime.cs:44-54,86-112'
sources:
  - source: '旧存档携带'
    detail: '只能从旧版本存档继承过来；当前定义既没有售卖者也没有掉落率，商店与配方里也没有它（据 Fishing.Items.equipment.json:245-260; Fishing.Gameplay.metadata.json:3201-3266）'
related:
  - 'gf_salted_fish'
  - 'gf_empty_can_small'
  - 'gf_fish_can_small'
  - 'gf_processing_station'
notes: '价格 10，占 2×3 格，类型 HOUSEHOLD_GOOD，附物列表为空；旧素材里它还是 6×4、最大 50000 克的腌制容器（据 Fishing.Items.equipment.json:245-260; TackleShop.assets.fish_processing.json:204-221）'
---
