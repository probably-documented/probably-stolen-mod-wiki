---
item_id: 'gf_food_freezer'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '当冷鲜仓储用：内部 20×20 格，模式 Freezer，可放食物、活鱼和鱼苗；没有加工配方，纯粹保鲜存放'
    source: '据 Fishing.Items.storage.json:2-26; TackleShop.Mod.Items.Storage/StorageBehavior.cs:7-16'
  - type: 'limit'
    text: '只收带 FOOD、FISH_ITEM_TAG 或 FISH_FRY_TAG 的东西；容器和背包一律拒收，避免把整个箱子塞进冰柜'
    source: '据 TackleShop/FreezerFishStasisRuntime.cs:66-77; TackleShop.Mod.Items.Storage/StorageBehavior.cs:13-16'
  - type: 'use'
    text: '活鱼和鱼苗放进冰柜后暂停生理周期（不成长、不掉状态，也不会触发缺氧警告），取出后恢复正常；死鱼不享受暂停，照常结算'
    source: '据 TackleShop/FreezerFishStasisRuntime.cs:24-51; TackleShop.Mod.Items.Storage/StorageBehavior.cs:34-41'
sources:
  - source: '威利渔具铺初始货架'
    detail: '开局货架就有 1 件，价格 650 信用点；之后按货架刷新规则补货，终端威利商店的「加工设备」分类也能订（据 TackleShop/Runtime.cs:44-55; TackleShop/TerminalProductCatalog.cs:61-76）'
related:
  - 'gf_canned_goods_rack'
  - 'gf_drying_rack'
  - 'gf_glass_fish'
  - 'gf_glass_fish_fry'
notes: '价格 650，占 3×2 格，类型 STORAGE，带 IGNORE_CHILD_VALUE 与 storage 挂接；容器 20×20；模式 Freezer；价格与尺寸据 Fishing.Items.storage.json:2-26'
---
