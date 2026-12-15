---
item_id: 'gf_nautilite_shell'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '提取时把剩余壳价按原螺石品级盖成壳价：劣品与常品回收 15%，佳品 25%，典藏 35%，四舍五入取整；之后按这个盖章价格出售换信用点，价值随螺石品种、品级、切口与精磨裂数变化'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:335-346; TackleShop.Logic.Nautilites/NautiliteRules.cs:16,303-307; TackleShop.Mod.Nautilites/MineralOriginRuntime.cs:87-91,117-138'
  - type: 'process'
    text: '在加工台矿物提取中每次提取必出 1 个残壳，放在产出区；带相同壳价且矿源数据相同的残壳才能叠放，原始物品定义里的 Value 是 0'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; TackleShop.Mod.Nautilites/MineralOriginRuntime.cs:52-68; Fishing.Items.nautilite.json:134-145'
  - type: 'limit'
    text: '不参与首饰加工也不在矿物精制材料白名单里，不能放宝石槽、模具槽、配件槽或材料格，只作提取副产物出售或收藏'
    source: '据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:201-206; TackleShop.Mod.Nautilites/MineralProcessing.cs:55-71'
sources:
  - source: '螺石加工台提取'
    detail: '把切出至少一个露矿切口的螺石放进螺石槽并点提取矿物，产出列表第一位固定为螺石残壳，随后是每个露矿切口对应的矿物；残壳被写入 GF_NAUTILITE_SHELL_VALUE 标签并按该值重设价格（据 TackleShop.Mod.Nautilites/NautiliteWorkbenchSession.cs:265-288,318-348; TackleShop.Mod.Nautilites/MineralOriginRuntime.cs:87-91,117-138; TackleShop.Logic.Nautilites/NautiliteRules.cs:303-307）'
    probability: '不随机：只要成功完成一次提取就必得 1 个'
related:
  - 'gofishing_nautilite'
  - 'gf_nautilite_workbench'
  - 'gf_nautilite_ore_5'
  - 'gf_nautilite_disassembly_manual'
notes: '价格 0，占 2×2 格，类型 MATERIAL；实际价格在提取时按品级 15%/15%/25%/35% 的壳价回收比例动态盖章，堆叠必须壳价与矿源标签完全一致（据 Fishing.Items.nautilite.json:134-145; TackleShop.Logic.Nautilites/NautiliteRules.cs:16,303-307; TackleShop.Mod.Nautilites/MineralOriginRuntime.cs:52-68,87-91）'
---
