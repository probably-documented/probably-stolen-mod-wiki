---
item_id: 'gf_nautilite_ore_7'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在加工台矿物精制中研磨成赤铁粉：普通赤铁矿每 2 块出 1 份赤铁粉，高纯度矿块单块出 2 份；带「杂质多」特质且唯一编号为偶数时，未升级的加工台需要第 3 块赤铁矿或 1 份低级/高级研磨剂补料，一次最多执行 10 份'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-35,55-84,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:415-483'
  - type: 'craft'
    text: '赤铁粉与铜蓝粉按 1:1 合成金属底托，一次最多 10 份；金属底托可与高级研磨剂 1:1 合成精度组件，也可放进首饰加工配件格，切割成功时消耗 1 个，整批首饰加价 20%、上限 150'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:395-412,420-483; TackleShop.Logic.Nautilites/GemCutRules.cs:15-17,223-252'
  - type: 'limit'
    text: '不属于 1–4 号首饰宝石，宝石槽拒收，只能作为 5–8 号低阶矿进入矿物精制材料格；装载后归为 BASIC_MATERIAL 并去掉 GEMSTONE_TAG；价格 10，占 1×1 格'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:177-189; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; Fishing.Items.nautilite.json:235-248'
sources:
  - source: '螺石加工台提取（露矿切口 7）'
    detail: '露矿螺石在加工台提取时，切口结果为 7 的每个切口各产 1 块赤铁矿；该结果在劣/常/佳/典品级权重为 980/7000、1224/9000、1452/11000、1664/13000，提取价值按矿物基础 20 × 螺种 100%/110%/125% × 品级 75%/100%/135%/180% × 特质（高纯度 115%、致密 120%、杂质多 75%、普通 100%）取整，并记录产地、螺种、品级与特质（据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; Fishing.Nautilites.json:8-53; TackleShop.Logic.Nautilites/MineralValueRules.cs:9-13,50-70,99-195; TackleShop.Mod.Nautilites/MineralOriginRuntime.cs:75-85,140-159）'
    probability: '每刀按品级权重抽出：劣品 14.00%、常品 13.60%、佳品 13.20%、典藏 12.80%'
related:
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_ore_6'
  - 'gf_nautilite_ore_8'
  - 'gf_nautilite_hematite_powder'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_workbench'
notes: '价格 10，占 1×1 格，类型 MATERIAL 与 BASIC_MATERIAL，无 GEMSTONE_TAG；矿物基础值为 20（索引 2），特质「致密」为 120% 档；精制材料格会接收 5–8 号矿，因此赤铁矿也能作为研磨剂补料前的低阶矿原料（据 Fishing.Items.nautilite.json:235-248; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; TackleShop.Mod.Nautilites/MineralProcessing.cs:23,73-84,150-230; TackleShop.Logic.Nautilites/MineralValueRules.cs:11,169-175）'
---
