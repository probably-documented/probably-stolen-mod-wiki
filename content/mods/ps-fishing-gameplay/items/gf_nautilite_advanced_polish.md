---
item_id: 'gf_nautilite_advanced_polish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台矿物精制中由紫晶粉与低级研磨剂按 1:1 合成，一次最多执行 10 份；与金属底托按 1:1 可继续合成加工台精度组件'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-35,95-130; TackleShop/GemProcessingManualView.cs:249-275'
  - type: 'process'
    text: '加工台未升级时，研磨松散或杂质多且唯一编号为偶数的 5–8 号低阶矿，若凑不齐第 3 块同类矿，可用 1 份高级研磨剂（或低级研磨剂）代替补料；升级精度组件后劣矿研磨免补料，高级研磨剂也不被消耗'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:150-230; TackleShop.localization.zh.json:2194-2197; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:429-490'
  - type: 'limit'
    text: '价格 79，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；在 8 格材料区里与低级研磨剂同属可补料研磨剂，补料时两者效果与消耗等价'
    source: '据 Fishing.Items.nautilite.json:582-597; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:44-53; TackleShop.Mod.Nautilites/MineralProcessing.cs:164-216'
sources:
  - source: '螺石加工台矿物精制（配方合成）'
    detail: '在加工台矿物精制材料区同时放入紫晶粉与低级研磨剂，按 1:1 配比合成，一次最多产出 10 份高级研磨剂；产出区空间不足时不扣原料（据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130; TackleShop/GemProcessingManualView.cs:249-275; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:451-489）'
    probability: '不随机：每 1 份紫晶粉加 1 份低级研磨剂固定产出 1 份高级研磨剂'
related:
  - 'gf_nautilite_amethyst_powder'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_chlorite_powder'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_ore_8'
notes: '价格 79，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；本地化描述为用于研磨劣质矿物时补料、也可制作精度组件，位于紫晶粉 + 低级研磨剂 → 高级研磨剂 + 金属底托 → 精度组件的配方链上（据 Fishing.Items.nautilite.json:582-597; TackleShop.localization.zh.json:2589-2591; TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35）'
---
