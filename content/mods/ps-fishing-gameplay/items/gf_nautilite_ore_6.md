---
item_id: 'gf_nautilite_ore_6'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在加工台矿物精制的 8 格材料区研磨：普通蓝铜矿每 2 块出 1 份铜蓝粉，高纯度特质单块出 2 份；「杂质多」且唯一编号为偶数的矿块在加工台未升级时需要第 3 块同类矿或 1 份低级/高级研磨剂补料，升级精度组件后免补料，一次最多结算 10 份'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,55-84,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:415-483'
  - type: 'craft'
    text: '蓝铜矿磨成的铜蓝粉参与两条 1:1 配方：与绿泥石粉合成低级研磨剂，或与赤铁粉合成金属底托，一次最多执行 10 份；低级研磨剂可再配紫晶粉做高级研磨剂，金属底托可配高级研磨剂做精度组件用来永久升级加工台'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:395-412,420-483; TackleShop.Logic.Nautilites/GemCutRules.cs:15-17,223-252'
  - type: 'limit'
    text: '不是首饰宝石：宝石槽只接受 1–4 号，蓝铜矿只能进矿物精制材料格；装载时会被归为 BASIC_MATERIAL 并清掉 GEMSTONE_TAG；价格 10，占 1×1 格'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:177-189; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; Fishing.Items.nautilite.json:221-234'
sources:
  - source: '螺石加工台提取（露矿切口 6）'
    detail: '把切出露矿切口的螺石放进加工台 2×2 螺石槽并点提取矿物，切口结果为 6 的每个切口各产 1 块蓝铜矿；该结果在劣/常/佳/典品级权重为 735/7000、918/9000、1089/11000、1248/13000，提取价值按矿物基础 16 × 螺种 100%/110%/125% × 品级 75%/100%/135%/180% × 特质（高纯度 115%、含铜脉 125%、杂质多 75%、普通 100%）取整（据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; Fishing.Nautilites.json:8-53; TackleShop.Logic.Nautilites/MineralValueRules.cs:9-13,50-70,99-195; TackleShop.Logic.Nautilites/NautiliteRules.cs:159-175）'
    probability: '每刀按品级权重抽出：劣品 10.50%、常品 10.20%、佳品 9.90%、典藏 9.60%'
related:
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_ore_7'
  - 'gf_nautilite_ore_8'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_workbench'
  - 'gofishing_nautilite'
notes: '价格 10，占 1×1 格，类型 MATERIAL 与 BASIC_MATERIAL，无 GEMSTONE_TAG；属于 5–8 号低阶矿，只能进矿物精制；矿物基础值为 16（索引 1），特质「含铜脉」为 125% 档（据 Fishing.Items.nautilite.json:221-234; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; TackleShop.Mod.Nautilites/MineralProcessing.cs:23,73-84; TackleShop.Logic.Nautilites/MineralValueRules.cs:11,169-174）'
---
