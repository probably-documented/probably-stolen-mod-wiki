---
item_id: 'gf_nautilite_mold_earring'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '把耳环模具放进加工台首饰加工区的模具槽，并配 1 颗 1–4 号宝石（绿萤芯、蓝晶芯、赤霞芯或星紫芯）；预览按模具后缀 earring 与宝石末位编号决定成品，例如 1 号绿萤芯配耳环模具指向绿萤芯耳环，2–4 号同理，点「进入切割」排样后切出耳环'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:358-413; TackleShop.Logic.Nautilites/NautiliteRules.cs:177-208; TackleShop/GemCutInspectionView.cs:233-292'
  - type: 'process'
    text: '模具槽限放 1 个且与戒指、项链模具共用 IsJewelryMold 白名单；切割成功时只消耗宝石和可选的 1 个金属底托，耳环模具留在原槽不扣耐久，也不进入矿物精制材料区'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:201-208,249-254; TackleShop.Mod.Nautilites/GemCutRuntime.cs:136-235; TackleShop.Logic.Nautilites/NautiliteRules.cs:191-198'
  - type: 'limit'
    text: '价格 0，占 1×1 格，类型 TOOL 并带 IMPORTANT_TAG；归为工具类而不是材料；没有商店或终端购买入口，只从 1500 信用点的螺石加工解锁礼包领取，全档固定一件'
    source: '据 Fishing.Items.nautilite.json:337-350; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:37-43; TackleShop/NautiliteProcessingAccess.cs:10-14,237-281'
sources:
  - source: '威利「螺石加工」解锁礼包'
    detail: '在威利处花 1500 信用点解锁螺石加工后，固定发放螺石加工台、加工手册以及戒指、耳环、项链模具各一件；礼包逐件经 DevicePurchaseService 投递，空间不足时未领物品保留待领并重试（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/NautiliteProcessingAccess.cs:10-14,139-189,237-281）'
    probability: '不随机：解锁后固定赠送一件'
related:
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_disassembly_manual'
  - 'gf_nautilite_mold_ring'
  - 'gf_nautilite_earring_1'
  - 'gf_nautilite_earring_2'
  - 'gf_nautilite_earring_3'
  - 'gf_nautilite_earring_4'
  - 'gofishing_nautilite'
notes: '价格 0，占 1×1 格，类型 TOOL，带 IMPORTANT_TAG；与戒指、项链模具同为可重复使用的首饰模具，配方表列 1 颗宝石 + 1 个模具；耳环款式的底价比同色戒指高 1 点（小件）或 2 点（大件）（据 Fishing.Items.nautilite.json:66-73,337-350; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:37-43; TackleShop.Logic.Nautilites/MineralValueRules.cs:34-46,82-92）'
---
