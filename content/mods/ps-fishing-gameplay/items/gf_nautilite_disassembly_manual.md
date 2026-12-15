---
item_id: 'gf_nautilite_disassembly_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开 5 页《螺石加工手册》：提取矿物、首饰制作、价值估算、八格矿物精制、精度与边料；书里写明每个露矿切口产 1 块矿物、残壳按品级回收剩余壳价 15%/15%/25%/35%，矿石可切出多件首饰且模具可反复使用'
    source: '据 TackleShop/GemProcessingManual.cs:5-11,29-52; TackleShop/GemProcessingManualView.cs:65-89,133-311; TackleShop.localization.zh.json:2157-2198; TackleShop/GemProcessingManualActivatePatch.cs:9-20'
  - type: 'learn'
    text: '手册附四组精制配方与价格规则：金属底托成功后消耗 1 个、整批加价 20% 上限 150；把精度组件单独放进材料格安装会永久升级当前加工台，大件首饰增加固定工艺加值，精制劣矿免补料并回收同色普通矿粉'
    source: '据 TackleShop.localization.zh.json:2172-2198; TackleShop.Logic.Nautilites/GemCutRules.cs:15-17,223-252; TackleShop.Mod.Nautilites/MineralProcessing.cs:29-53,150-230'
  - type: 'limit'
    text: '需要角色能阅读才能翻开；价格 25，占 2×3 格，带 IMPORTANT_TAG 与 GUIDE_PAPER_TAG；全档单份，解锁后威利终端把它归入手册分类且只在未持有时上架'
    source: '据 TackleShop/GemProcessingManual.cs:29-52; Fishing.Items.nautilite.json:3-15; TackleShop/TerminalProductCatalog.cs:75-82,119-132; TackleShop/WillyOwnedStockRuntime.cs:8-13; TackleShop/Runtime.cs:119-122'
sources:
  - source: '威利「螺石加工」解锁礼包'
    detail: '在威利处支付 1500 信用点解锁螺石加工，完成后一次交付五件入门物品：螺石加工台、螺石加工手册、戒指模具、耳环模具、项链模具；台面或仓库放不下时保留待领并下次重试，解锁状态记在 PSTackleShop.NautiliteProcessingV1（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:10-14,139-189,237-281; TackleShop/Runtime.cs:119-122）'
    probability: '不随机：支付 1500 信用点解锁后固定赠送一本'
related:
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_ore_1'
  - 'gf_nautilite_shell'
  - 'gofishing_nautilite'
  - 'tackle_shop_nautilite_manual'
notes: '价格 25，占 2×3 格，类型 DOCUMENT，带 IMPORTANT_TAG、GUIDE_PAPER_TAG；画册 ID 为 GoFishing_GemProcessingManual、共 5 页，翻页内容含矿物/首饰/价格/精制/精度五张图文页（据 Fishing.Items.nautilite.json:3-15; TackleShop/GemProcessingManual.cs:7-9; TackleShop/GemProcessingManualView.cs:65-89）'
---
