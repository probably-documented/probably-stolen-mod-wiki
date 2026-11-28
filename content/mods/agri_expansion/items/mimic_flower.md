---
item_id: 'mimic_flower'
mod: agri_expansion
title: ''
usage:
  - type: 'copy'
    text: '把花拖到一件单价不超过 100 的普通物品上，复制出同种物品 1 件；机器、所有作物与种子、活鱼活鼠等活体、带子物品的东西都不能复制，装着液体的容器要先倒空，背包里还得留出足够格子'
    source: '据 AgriSuperCrops.cs:210-213；AgriSuperEffects.cs:109-200；AgriSuperManual.cs:15'
  - type: 'copy-risk'
    text: '复制成功才会消耗这朵花；位置不够或目标不合格时，花与原物都原样留下，不会白丢'
    source: '据 AgriSuperEffects.cs:122-200；AgriSuperManual.cs:15'
  - type: 'plant'
    text: '用拟似花种子在超科技水培系统或Ⅴ级终端的集成农场里种：标准周期 16 天，每轮消耗 200 mL 不含任何水的培养物；健康时一次收 4 到 8 朵，另返还 1 颗种子'
    source: '据 AgriSuperManual.cs:5,15；AgriSuperRules.cs:35-46,61-77,97-121；AgriSuperCrops.cs:179-190'
  - type: 'culture'
    text: '培养物里一滴水都不能有，农场不会替它自动补水或补肥，要自己配好再放进去；环境不符时停止生长，不扣培养物也不耗电'
    source: '据 AgriSuperManual.cs:5,15；AgriFarm.cs:3314-3322；AgriSuperGrowth.cs:14-50'
sources:
  - source: '种植收获'
    detail: '用拟似花种子在水培装置里种出，健康度决定一次收 4 到 8 朵，同时返还 1 颗种子（据 AgriSuperRules.cs:61-77；AgriSuperCrops.cs:179-190）'
related:
  - 'mimic_flower_seed'
  - 'star_marrow_orchid'
  - 'fate_wheel_fruit'
  - 'agri_super_hydroponic'
notes: '单价 250，占 2×2 格，品类为材料。复制看的是目标刷新后的售价，上限 100；复制出来的成品固定 1 件，原物的内容物不会被一起复制（据 AgriSuperEffects.cs:115-167）。'
---
