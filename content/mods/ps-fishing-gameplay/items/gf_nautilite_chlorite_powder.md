---
item_id: 'gf_nautilite_chlorite_powder'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在加工台矿物精制的 8 格材料区研磨 5 号矿绿泥石得到：普通绿泥石每 2 块出 1 份绿泥石粉，高纯度特质每块出 2 份；松散或杂质多且唯一编号为偶数的矿块在加工台未升级时需要第 3 块同类矿或 1 份低级/高级研磨剂补料，升级精度组件后免补料，单批最多结算 10 份'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:429-490; TackleShop.localization.zh.json:2185-2197'
  - type: 'craft'
    text: '与铜蓝粉按 1:1 放进矿物精制材料格可合成低级研磨剂，一次最多执行 10 份；低级研磨剂再与紫晶粉合成高级研磨剂，高级研磨剂配金属底托可制作精度组件，用来永久升级当前加工台；升级后的加工台切割绿萤芯若余料还能放下小圆并留缝，会额外回收 1 份绿泥石粉'
    source: '据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-42,95-130; TackleShop/GemProcessingManualView.cs:249-275; TackleShop.Mod.Nautilites/GemCutRuntime.cs:105-118,187-209; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:451-489'
  - type: 'limit'
    text: '价格 16，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；只能放进矿物精制的材料格，宝石槽只接受 1–4 号宝石，不接受矿粉；装载时会被归入精制材料类'
    source: '据 Fishing.Items.nautilite.json:485-500; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:44-53; TackleShop.Mod.Nautilites/MineralProcessing.cs:55-84'
sources:
  - source: '螺石加工台矿物精制（研磨绿泥石）'
    detail: '把切出露矿切口 5 的绿泥石放进加工台矿物精制区研磨即可获得：普通矿每 2 块出 1 份，高纯度矿每块出 2 份；松散或杂质多且唯一编号为偶数的矿块未升级时需补料，升级后免补料；产出区空间不足时不扣原料，单批上限 10 份（据 TackleShop.Mod.Nautilites/MineralProcessing.cs:23,95-130,150-230; TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:429-490; TackleShop.localization.zh.json:2185-2197）'
    probability: '不随机：普通 2 块出 1 份、高纯度 1 块出 2 份，按投入矿块结算'
related:
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_ore_6'
  - 'gf_nautilite_azurite_powder'
  - 'gf_nautilite_basic_polish'
  - 'gf_nautilite_metal_mount'
  - 'gf_nautilite_advanced_polish'
  - 'gf_nautilite_precision_module'
  - 'gf_nautilite_workbench'
  - 'gofishing_nautilite'
notes: '价格 16，占 1×1 格，类型 MATERIAL 与 REFINED_MATERIAL；是低级研磨剂的第一种原料（绿泥石粉 + 铜蓝粉 → 低级研磨剂），也是升级台切割绿萤芯时的边角回收粉；本地化描述为研磨提取的矿粉，可用于配制研磨剂或制作底托（据 Fishing.Items.nautilite.json:485-500; TackleShop.localization.zh.json:2602-2603; TackleShop.Mod.Nautilites/MineralProcessing.cs:23,29-42）'
---
