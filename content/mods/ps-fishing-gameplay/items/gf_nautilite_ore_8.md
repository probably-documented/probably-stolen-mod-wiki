---
item_id: 'gf_nautilite_ore_8'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在加工台矿物精制的 8 格材料区研磨成紫晶粉：普通紫石英每 2 块出 1 份紫晶粉，高纯度单块出 2 份；带「杂质多」且唯一编号为偶数时，未升级加工台需补第 3 块紫石英或 1 份低级/高级研磨剂，升级后可直接按两块一份研磨'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,73-84,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:415-483'
  - type: 'craft'
    text: '紫晶粉与低级研磨剂按 1:1 合成高级研磨剂，一次最多 10 份；高级研磨剂既能给劣矿研磨当补料，也能与金属底托 1:1 合成精度组件，单独放进材料格安装后永久升级当前加工台'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:420-483'
  - type: 'limit'
    text: '不是首饰宝石：宝石槽只接受 1–4 号，紫石英只能进矿物精制材料格；装载时归为 BASIC_MATERIAL 并清掉 GEMSTONE_TAG；价格 10，占 1×1 格'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:177-189; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; Fishing.Items.nautilite.json:249-262'
sources:
  - source: '螺石加工台提取（露矿切口 8）'
    detail: '将带露矿切口的螺石放进加工台螺石槽提取，切口结果为 8 的每个切口各产 1 块紫石英；该结果在劣/常/佳/典品级权重为 245/7000、306/9000、363/11000、416/13000，提取价值按矿物基础 28 × 螺种 100%/110%/125% × 品级 75%/100%/135%/180% × 特质（高纯度 115%、紫晶脉 130%、杂质多 75%、普通 100%）取整（据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; Fishing.Nautilites.json:8-53; TackleShop.Logic.Nautilites/MineralValueRules.cs:9-13,50-70,99-195; TackleShop.Logic.Nautilites/NautiliteRules.cs:159-175）'
    probability: '每刀按品级权重抽出：劣品 3.50%、常品 3.40%、佳品 3.30%、典藏 3.20%'
related:
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_ore_6'
  - 'gf_nautilite_ore_7'
  - 'gf_nautilite_amethyst_powder'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_advanced_polish'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_workbench'
notes: '价格 10，占 1×1 格，类型 MATERIAL 与 BASIC_MATERIAL，无 GEMSTONE_TAG；矿物基础值为 28（索引 3），特质「紫晶脉」为 130% 档；属于 5–8 号低阶矿且只能进矿物精制，是高级研磨剂原料紫晶粉的唯一矿源（据 Fishing.Items.nautilite.json:249-262; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:26-36; TackleShop.Mod.Nautilites/MineralProcessing.cs:23,73-84,150-230; TackleShop.Logic.Nautilites/MineralValueRules.cs:11,169-175）'
---
