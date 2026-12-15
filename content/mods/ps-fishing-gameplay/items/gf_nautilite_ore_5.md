---
item_id: 'gf_nautilite_ore_5'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在加工台矿物精制的 8 格材料区研磨：普通绿泥石每 2 块出 1 份绿泥石粉，高纯度特质单块出 2 份；松散或杂质多且唯一编号为偶数的矿块未升级时需要第 3 块同类矿或 1 份研磨剂补料，升级精度组件后免补料'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:150-230; TackleShop.localization.zh.json:2185-2187,2194-2197'
  - type: 'craft'
    text: '磨出的绿泥石粉与铜蓝粉 1:1 可合成低级研磨剂，一次最多执行 10 份；低级研磨剂再与紫晶粉合成高级研磨剂，高级研磨剂配金属底托合成精度组件，用来永久升级当前加工台'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130; TackleShop.localization.zh.json:2185-2191; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:420-483'
  - type: 'limit'
    text: '不是首饰宝石：宝石槽只接受 1–4 号，绿泥石只能放精制材料格；装载时会被归为 BASIC_MATERIAL 并清掉 GEMSTONE_TAG；价格 10，占 1×1'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:177-189; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; Fishing.Items.nautilite.json:208-219'
sources:
  - source: '螺石加工台提取（露矿切口）'
    detail: '露矿螺石在加工台提取时，切口结果为 5 的每个切口各产 1 块绿泥石；该结果在劣/常/佳/典品级权重为 490/7000、612/9000、726/11000、832/13000，提取价值按矿物基础 12 × 螺种 100%/110%/125% × 品级 75%/100%/135%/180% × 特质（高纯度 115%、松散 85%、杂质多 75%、普通 100%）取整（据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; Fishing.Nautilites.json:8-49; TackleShop.Logic.Nautilites/MineralValueRules.cs:11-13,65-70,99-195）'
    probability: '每刀按品级权重抽出，劣品 7.00%、常品约 6.80%、佳品约 6.60%、典藏约 6.40%'
related:
  - 'gf_nautilite_chlorite_powder'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_workbench'
  - 'gofishing_nautilite'
  - 'gf_nautilite_shell'
notes: '价格 10，占 1×1 格，类型 MATERIAL 与 BASIC_MATERIAL，无 GEMSTONE_TAG；属于 5–8 号低阶矿，只能进矿物精制；矿物基础值为 12，绿泥石粉是低级研磨剂的第一种原料（据 Fishing.Items.nautilite.json:208-219; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-35,55-84; TackleShop.Logic.Nautilites/MineralValueRules.cs:11,65-70）'
---
