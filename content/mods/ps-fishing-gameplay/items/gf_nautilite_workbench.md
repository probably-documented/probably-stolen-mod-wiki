---
item_id: 'gf_nautilite_workbench'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '双击打开 10×8 的加工窗口，内分矿物提取、首饰加工、矿物精制三块；只有物品已拥有且窗口可见时按钮才生效，界面标题取自本物品名称'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchAttachment.cs:7-12; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:62-72,96-228; Fishing.Items.nautilite.json:30-33'
  - type: 'process'
    text: '矿物提取：把有露矿切口的螺石放进 2×2 螺石槽，点提取矿物会产出 1 个螺石残壳加每个露矿切口各 1 块对应编号矿物；产出区空间不足时整批回滚并保留原料'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-348,502-592; TackleShop.Logic.Nautilites/NautiliteRules.cs:159-175'
  - type: 'process'
    text: '首饰加工：放 1 颗 1–4 号宝石和戒指/耳环/项链模具，可再放 1 个金属底托，进入切割后在晶面上摆小圆/菱形/椭圆/水滴轮廓，模具不消耗；矿物精制：8 格混放低阶矿、矿粉与研磨剂，最多执行 10 份配方，把 5–8 号矿磨成矿粉并合成研磨剂、金属底托和精度组件'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:124-128,201-208,358-483; TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,55-130,150-230; TackleShop.Logic.Nautilites/GemCutRules.cs:15-17'
  - type: 'limit'
    text: '价格 500，占 3×2 格，类型 MACHINE；货架与终端目录都不出售它，只从威利 1500 信用点的螺石加工礼包获得；安装精度组件后本物品带上 GF_NAUTILITE_PRECISION 永久升级标记'
    source: '据 Fishing.Items.nautilite.json:18-29; TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:14,237-267; TackleShop/Runtime.cs:98-137; TackleShop.Mod.Nautilites/MineralProcessing.cs:44-53'
sources:
  - source: '威利「螺石加工」解锁礼包'
    detail: '支付 1500 信用点解锁后，与螺石加工手册及戒指、耳环、项链模具各一件一起发放；领取使用 DevicePurchaseService 逐件投递，空间不足时未领物品保留待领，下次加载或解锁服务时重试（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:10-14,139-189,237-281）'
    probability: '不随机：支付 1500 信用点解锁后固定赠送一台'
related:
  - 'gf_nautilite_disassembly_manual'
  - 'gofishing_nautilite'
  - 'gf_nautilite_ore_1'
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_precision_module'
notes: '价格 500，占 3×2 格，类型 MACHINE；内部工位含螺石 2×2、宝石/模具/配件各 1×1、材料 8×1 与 10×8 产出格；加工台支持放入精度组件，升级后大件首饰提高工艺加值且研磨劣矿无需补料（据 Fishing.Items.nautilite.json:18-33; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:123-134; TackleShop.Mod.Nautilites/MineralProcessing.cs:44-53,150-230）'
---
