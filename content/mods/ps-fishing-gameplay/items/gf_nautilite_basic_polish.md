---
item_id: 'gf_nautilite_basic_polish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台矿物精制中由绿泥石粉与铜蓝粉按 1:1 合成，一次最多执行 10 份；与紫晶粉按 1:1 可继续合成高级研磨剂，两格都放低级研磨剂时按一份原料结算'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-35,95-130; TackleShop/GemProcessingManualView.cs:249-275'
  - type: 'process'
    text: '加工台未升级时，研磨松散或杂质多且唯一编号为偶数的 5–8 号低阶矿，若凑不齐第 3 块同类矿，可用 1 份低级研磨剂（或高级研磨剂）代替补料，每 2 块劣质矿消耗 1 份；升级精度组件后不再需要补料，研磨剂也不会被消耗'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:150-230; TackleShop.localization.zh.json:2194-2197; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:429-490'
  - type: 'limit'
    text: '价格 38，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；作为精制材料放进 8 格材料区，补料时与高级研磨剂效果等价、按 1 份消耗'
    source: '据 Fishing.Items.nautilite.json:550-565; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:44-53; TackleShop.Mod.Nautilites/MineralProcessing.cs:164-216'
sources:
  - source: '螺石加工台矿物精制（配方合成）'
    detail: '在加工台矿物精制材料区同时放入绿泥石粉与铜蓝粉，按 1:1 配比合成，一次最多产出 10 份低级研磨剂；产出区空间不足时不扣原料（据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130; TackleShop/GemProcessingManualView.cs:249-275; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:451-489）'
    probability: '不随机：每 1 份绿泥石粉加 1 份铜蓝粉固定产出 1 份低级研磨剂'
related:
  - 'gf_nautilite_chlorite_powder'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_amethyst_powder'
  - 'gf_nautilite_advanced_polish'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_ore_7'
notes: '价格 38，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；本地化描述为用于处理劣质矿物和配制高级研磨剂，来源是绿泥石粉配铜蓝粉，精制链上通向高级研磨剂与精度组件（据 Fishing.Items.nautilite.json:550-565; TackleShop.localization.zh.json:2598-2600; TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35）'
---
