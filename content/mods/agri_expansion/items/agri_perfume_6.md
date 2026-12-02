---
item_id: 'agri_perfume_6'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气没凑齐任何一款功能香水的目标时，才落到这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:216-227'
  - type: 'use'
    text: '没有使用效果，不能像功能香水那样激活；只能当商品卖'
    source: '据 AgriPerfumeRules.cs:75-82、AgriPerfumeItems.cs:133-142、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；售价不按固定标价，而是按瓶内八类香气的强度逐项累加，最高 1200'
    source: '据 AgriPerfumeRules.cs:274-282、AgriPerfumeItems.cs:201-204'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应后逐项比对功能香水的目标，一款都没达标就产出本款；它是失败配方的兜底产物，数据价格 200 只是名义标价（据 AgriPerfumeRules.cs:202-227）'
  - source: '按香气计价'
    detail: '售价 = 200 加八类香气的 权重×香气×(香气+1)÷2 之和（权重 花朵 14、青草 8、果实 10、蜜甜 16、木质 12、辛辣 18、烟熏 22、金属 26），向下取整到 10 的倍数并封顶 1200；香气越浓越值钱，所以故意混出高强度杂香也能卖高价（据 AgriPerfumeRules.cs:12,274-282）'
related:
  - 'agri_scent_wine_berry_paste'
  - 'agri_scent_broadleaf_powder'
  - 'agri_perfume_0'
  - 'agri_perfume_7'
  - 'agri_scent_blender'
notes: '自调香水是唯一不能用的香水，价值全看香气浓度。烟雾和金属的权重最高，把这两类堆高最容易把兜底香水卖出接近上限的价钱。'
---
