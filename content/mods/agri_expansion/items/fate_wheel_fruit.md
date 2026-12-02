---
item_id: 'fate_wheel_fruit'
mod: agri_expansion
title: ''
usage:
  - type: 'consume'
    text: '在物品栏里直接激活使用：永久幸运 +10，可以一直叠加，睡觉与读档都不会消失；每次使用消耗 1 颗'
    source: '据 AgriSuperCrops.cs:205-209；AgriSuperEffects.cs:202-209；AgriSuperLuckPatch.cs；AgriSuperManual.cs:13'
  - type: 'luck-total'
    text: '物品提示会显示命轮果累计给出的永久幸运总值；这个值直接加在角色当前的幸运上，除整数上限外没有封顶'
    source: '据 AgriSuperCrops.cs:207-208；AgriSuperRules.cs:123-126；AgriSuperEffects.cs:12-22'
  - type: 'plant'
    text: '用命轮树种子在超科技水培系统或Ⅴ级终端的集成农场里种：标准周期 30 天，每轮消耗 100 mL 非液体干物质，培养物里不得含任何液体；一次只收 1 颗果实，另返还 1 颗种子'
    source: '据 AgriSuperManual.cs:5,13；AgriSuperRules.cs:35-46,61-77,97-121；AgriSuperCrops.cs:179-190'
  - type: 'culture'
    text: '培养前要手动把所有液体烘干，剩下的矿物质、植物质等干料都能喂它；农场不为它自动补水，环境不符时停止生长，不扣料也不耗电'
    source: '据 AgriSuperManual.cs:5,13；AgriFarm.cs:3314-3322；AgriSuperGrowth.cs:14-50'
sources:
  - source: '种植收获'
    detail: '用命轮树种子在水培装置里种出，固定收 1 颗果实并返还 1 颗种子，是三种超科技作物里周期最长的一种（据 AgriSuperRules.cs:35-46,61-77；AgriSuperCrops.cs:179-190）'
related:
  - 'fate_wheel_fruit_seed'
  - 'star_marrow_orchid'
  - 'mimic_flower'
  - 'agri_super_hydroponic'
notes: '单价 2000，占 2×2 格，品类为材料；种子名写作「命轮树种子」，树与果共用同一套数据，只是称呼不同（据 AgriSuperCrops.cs:47-54,89）。永久幸运是可累积的存档数值，不随作物枯死或出售果实而减少。'
---
