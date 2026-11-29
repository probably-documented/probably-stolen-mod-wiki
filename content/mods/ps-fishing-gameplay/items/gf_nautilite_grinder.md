---
item_id: 'gf_nautilite_grinder'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '在物品栏选中打磨器后点螺石，直接打开螺石工作台（开皮／切割／精磨）；双击螺石检视也会进同一个界面，所以它不是开皮的必需品'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/NautiliteGrinderAttachment.cs:9-19; TackleShop/NautiliteInspectionPatch.cs:6-12; TackleShop/NautiliteRuntime.cs:358-368'
  - type: 'use'
    text: '切割时把上方打磨机拖到切口，白色磨头压在切口上满 2 秒才结算一刀；一块螺石最多 3 个切口，切口可能只是石面，也可能露出绿萤芯等内芯，开始精磨后不能再切'
    source: '据 TackleShop/NautiliteCuttingSession.cs:15-60,120-170; TackleShop.Logic.Nautilites/NautiliteRules.cs:114-149; TackleShop.localization.zh.json:2970,3014'
  - type: 'limit'
    text: '价格 50、类型 TOOL、带 IMPORTANT_TAG；源码里没有消耗或耐久逻辑，一把可以反复用，切割本身不扣它'
    source: '据 Fishing.Items.special-devices.json:119-140'
sources:
  - source: '待补充：源码里没有上架或发放入口'
    detail: '物品定义在 special-devices 里并挂 nautiliteGrinder 挂接，但反编译源码里找不到出售、任务奖励或发放逻辑：螺石商人的货只有螺石，威利货架与港口装备单都没有它，正常玩法获取途径待补充（据 Fishing.Items.special-devices.json:119-140; TackleShop/NautiliteRuntime.cs:427-446; TackleShop/SimpleFishingRuntime.cs:474-490; TackleShop/TidalExpeditionRuntime.cs:22197-22200）'
related:
  - 'gofishing_nautilite'
  - 'tackle_shop_nautilite_manual'
  - 'gf_fishery_terminal'
notes: '价格 50，占 4×1 格，类型 TOOL，带 IMPORTANT_TAG；螺石共有 3 个切口位，精磨分 3 轮、每轮指针经过一段绿区时确认一次，点偏或漏点各留一道暗裂（据 Fishing.Items.special-devices.json:119-140; TackleShop.Logic.Nautilites/NautiliteRules.cs:8-10,151-201）'
---
