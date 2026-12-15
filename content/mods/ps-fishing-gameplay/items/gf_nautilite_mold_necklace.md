---
item_id: 'gf_nautilite_mold_necklace'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '把项链模具放进加工台首饰加工区的模具槽，再配 1 颗 1–4 号宝石（绿萤芯、蓝晶芯、赤霞芯或星紫芯）；款式预览按模具后缀 necklace 与宝石末位编号拼成对应款项链，点「进入切割」后在晶面摆小圆/菱形小件或椭圆/水滴大件轮廓，每个有效轮廓产出一枚对应项链'
    source: '据 Fishing.Items.nautilite.json:98-129; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:201-206,358-413; TackleShop.Logic.Nautilites/NautiliteRules.cs:177-208; TackleShop/GemCutInspectionView.cs:233-292; TackleShop.Mod.Nautilites/GemCutRuntime.cs:136-235'
  - type: 'process'
    text: '模具槽每次限放 1 件，只接受戒指、耳环、项链三种模具；切割结算会消耗宝石原件与可选的 1 个金属底托，但项链模具留在原槽不扣耐久、可反复用于下一颗宝石；产出区放不下整批首饰和回收矿粉时会回滚并保留宝石、模具、底托与排样'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:201-208,249-254,358-413; TackleShop.Mod.Nautilites/GemCutRuntime.cs:136-235; TackleShop.Logic.Nautilites/NautiliteRules.cs:191-208; TackleShop.localization.zh.json:2192-2197'
  - type: 'limit'
    text: '价格 0，占 1×1 格，类型 TOOL 并带 IMPORTANT_TAG；装载时移除 MATERIAL 并归为工具；常规货架与终端目录都不出售，只从威利 1500 信用点的螺石加工解锁礼包固定获得一件'
    source: '据 Fishing.Items.nautilite.json:411-424; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:37-43; TackleShop/Runtime.cs:98-137; TackleShop/NautiliteProcessingAccess.cs:10-14,237-281; TackleShop/WillyServiceCatalog.cs:19'
sources:
  - source: '威利「螺石加工」解锁礼包'
    detail: '在威利处支付 1500 信用点解锁螺石加工后，与螺石加工台、螺石加工手册、戒指模具、耳环模具一起发放项链模具各一件；礼包由 DevicePurchaseService 逐件投递，台面或仓库空间不足时保留待领并在下次加载或解锁服务时重试（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:10-14,139-189,237-281; TackleShop/Runtime.cs:98-137）'
    probability: '不随机：解锁后固定赠送一件'
related:
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_disassembly_manual'
  - 'gf_nautilite_mold_ring'
  - 'gf_nautilite_mold_earring'
  - 'gf_nautilite_necklace_1'
  - 'gf_nautilite_necklace_2'
  - 'gf_nautilite_necklace_3'
  - 'gf_nautilite_necklace_4'
  - 'gofishing_nautilite'
notes: '价格 0，占 1×1 格，类型 TOOL，带 IMPORTANT_TAG；项链模具与宝石末位编号拼出 gf_nautilite_necklace_1 至 necklace_4，因此只产项链；项链成品占 1×3 格，首饰底价按项链行计算，升级后大件加值 3/7/16/40（据 Fishing.Items.nautilite.json:98-129,411-424; TackleShop.Logic.Nautilites/NautiliteRules.cs:177-208; TackleShop.Logic.Nautilites/MineralValueRules.cs:34-48,82-92; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:37-43）'
---
