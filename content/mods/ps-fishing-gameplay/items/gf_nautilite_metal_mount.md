---
item_id: 'gf_nautilite_metal_mount'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台矿物精制中由赤铁粉与铜蓝粉按 1:1 合成，一次最多执行 10 份；与高级研磨剂按 1:1 可继续合成加工台精度组件'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-42,95-130; TackleShop/GemProcessingManualView.cs:249-275'
  - type: 'use'
    text: '放进加工台首饰加工的配件格（只接受金属底托），切割预览时空着也可开工；成功切割后消耗 1 个，整批首饰总价增加 20% 且最多加 150，加价按各件原价比例分摊、余数给小数部分靠前的件；失败回滚时不扣底托，成品带金属底托外观'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:204,358-412; TackleShop.Mod.Nautilites/GemCutRuntime.cs:105-118,176-209,237-250; TackleShop.Logic.Nautilites/GemCutRules.cs:15-17,223-252; TackleShop.localization.zh.json:2178-2179'
  - type: 'limit'
    text: '价格 49，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；矿物精制里既可作配方材料，也可在切割时作首饰配件消耗'
    source: '据 Fishing.Items.nautilite.json:566-581; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:44-53; TackleShop.Mod.Nautilites/MineralProcessing.cs:55-71'
sources:
  - source: '螺石加工台矿物精制（配方合成）'
    detail: '在加工台矿物精制材料区同时放入赤铁粉与铜蓝粉，按 1:1 配比合成，一次最多产出 10 份金属底托；产出区空间不足时不扣原料（据 TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35,95-130; TackleShop/GemProcessingManualView.cs:249-275; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:451-489）'
    probability: '不随机：每 1 份赤铁粉加 1 份铜蓝粉固定产出 1 份金属底托'
related:
  - 'gf_nautilite_hematite_powder'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_advanced_polish'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_ring_2'
notes: '价格 49，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；本地化描述为用于制作精度组件、切割成功时消耗一个，配件格加价 20% 上限 150，投产配方链为赤铁粉 + 铜蓝粉（据 Fishing.Items.nautilite.json:566-581; TackleShop.localization.zh.json:2625-2627,2178-2179; TackleShop.Mod.Nautilites/MineralProcessing.cs:29-35）'
---
