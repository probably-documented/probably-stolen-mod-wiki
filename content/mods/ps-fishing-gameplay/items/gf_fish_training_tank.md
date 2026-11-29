---
item_id: 'gf_fish_training_tank'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '放进水里通电的循环水槽，点按钮选体力、爆发、灵敏、韧性之一：鱼每晚自动训练一次，每次按已完成次数给随机成长（前 2 次 8+0~4 点，3–5 次 12+0~5 点，6–8 次 16+0~6 点），每只鱼最多 8 次；每次消耗最大饱食度的 10%'
    source: '据 TackleShop.Mod.Aquaculture/FishTrainingTank.cs:160-205,269-305; TackleShop.Logic.Items.Fish/FishTrainingRules.cs:9-47'
  - type: 'limit'
    text: '训练要当晚通电、水量够、鱼健康不低于最大值的 50%、饱食不低于 75%；没电或水不够时当晚直接不训练，健康或饱食不达标则跳过并在夜间日志里提示「饱食不足」或「健康不足」；只有带斗鱼档案的鱼种能练'
    source: '据 TackleShop.Mod.Aquaculture/FishTrainingTank.cs:82-95,286-291; TackleShop.Mod.Aquaculture/FishBreedingAttributes.cs:134-138; TackleShop.Logic.Items.Fish/FishDuelProfiles.cs:5-45'
  - type: 'use'
    text: '设备外观随所选项目切换（training_pool_项目_空槽/有水/有鱼），随时点「停止训练」可停；槽体默认 16×4，随原版 RAS 的宽度、高度扩容标签增加'
    source: '据 TackleShop.Mod.Aquaculture/FishTrainingTank.cs:31-52,55-71,160-205'
sources:
  - source: '威利终端养殖设备'
    detail: '渔业终端的养殖设备分类常驻 1500 信用点，每周限购 1 台；需先解锁原版水产养殖 II，再花 650 信用点开通「养殖系统」才能在终端采购（据 TackleShop/DeviceShopAvailability.cs:6-34; TackleShop/FisheryAccessRuntime.cs:23,104-126; TackleShop/TerminalProductCatalog.cs:34-37,138-146）'
    probability: '每周限购 1 台'
related:
  - 'gf_fishery_ecosystem'
  - 'gf_fishery_water_tank'
  - 'gf_fishery_terminal'
  - 'gf_ferrite_jellyfish'
  - 'gf_duel_tournament_pass'
notes: '价格 1500；数据里品类与占格都为空，外形沿用原版 Ras 养殖槽；养殖格 16×4，可随扩容标签增加；训练点数直接加在斗鱼大赛的四维上（据 Fishing.Items.special-devices.json:2-25; TackleShop.Mod.Aquaculture/FishTrainingTank.cs:55-71,216-236; TackleShop/DeviceShopAvailability.cs:6-28）'
---
