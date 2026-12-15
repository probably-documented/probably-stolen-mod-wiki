---
item_id: 'gf_nautilite_mold_ring'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台首饰加工区把戒指模具放进模具槽，再放 1 颗 1–4 号宝石（绿萤芯、蓝晶芯、赤霞芯或星紫芯），款式预览会按宝石编号指向对应的四款戒指；点「进入切割」后在晶面摆放小圆、菱形、椭圆或水滴轮廓，放下几个有效轮廓就切出几枚对应戒指'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:201-206,358-413; TackleShop.Logic.Nautilites/NautiliteRules.cs:177-208; TackleShop/GemCutInspectionView.cs:233-292; TackleShop.Mod.Nautilites/GemCutRuntime.cs:136-235'
  - type: 'process'
    text: '模具槽每次只收 1 件且只接受戒指、耳环、项链三种模具；切割结算会移除宝石并销毁宝石原件，可选金属底托单独消耗 1 个，但模具不会被消耗也不会离开槽位，源码里没有耐久逻辑，可反复用于下一颗宝石'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:249-254,358-413; TackleShop.Mod.Nautilites/GemCutRuntime.cs:136-235; TackleShop.Logic.Nautilites/NautiliteRules.cs:191-208'
  - type: 'limit'
    text: '价格 0，占 1×1 格，类型 TOOL 并带 IMPORTANT_TAG；装载时移除 MATERIAL 归为工具；常规货架与终端目录都不上架，只来自威利「螺石加工」解锁礼包的固定赠送，配方表另列 1 颗 1 号宝石加 1 个戒指模具的示例配方'
    source: '据 Fishing.Items.nautilite.json:34-41,263-276; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:37-43; TackleShop/Runtime.cs:98-137; TackleShop/NautiliteProcessingAccess.cs:14'
sources:
  - source: '威利「螺石加工」解锁礼包'
    detail: '在威利处支付 1500 信用点解锁螺石加工后，与螺石加工台、螺石加工手册、耳环模具、项链模具一起发放一件；领取走 DevicePurchaseService 逐件投递，台面或仓库放不下时保留待领，并在下次加载或解锁服务时重试（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:10-14,139-189,237-281; TackleShop/Runtime.cs:98-137）'
    probability: '不随机：支付 1500 信用点解锁后固定赠送一件'
related:
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_disassembly_manual'
  - 'gf_nautilite_ring_1'
  - 'gf_nautilite_ring_2'
  - 'gf_nautilite_ring_3'
  - 'gf_nautilite_ring_4'
  - 'gf_nautilite_mold_earring'
  - 'gofishing_nautilite'
notes: '价格 0，占 1×1 格，类型 TOOL，带 IMPORTANT_TAG；模具编号与宝石编号拼接成品 id（gf_nautilite_ring_1 至 ring_4），因此戒指模具只出戒指；配方表写最小/最大各 1 颗宝石与 1 个模具，实际排样按轮廓件数产出（据 Fishing.Items.nautilite.json:34-65,263-276; TackleShop.Logic.Nautilites/NautiliteRules.cs:191-208; TackleShop.Mod.Nautilites/GemCutRuntime.cs:46-54,136-235）'
---
