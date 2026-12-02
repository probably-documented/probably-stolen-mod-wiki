---
item_id: 'rld_kuchikami_yeast'
mod: red_light_district
title: ''
usage:
  - type: 'brew'
    text: '把酵母放进一个空酒瓶（游戏本体 `wine_bottle`，容器状态为 0），瓶里再加至少 749 ml 水，然后对瓶子执行「开始发酵」；本 mod 会跳过本体酿酒，写入 2 天发酵并抽干瓶里的水'
    source: '据 KuchikamiWine.cs:964-1009、1010-1067'
  - type: 'brew'
    text: '发酵启动的瞬间按水质定死酒标档位（1 粗桶劣酿到 5 琼浆玉液），2 个游戏日后瓶子变成[[rld_shengdi_wine]]；水不足 749 ml 时不启动，酵母仍留在瓶里'
    source: '据 KuchikamiWine.cs:862-920、993-1029、1171-1188'
  - type: 'risk'
    text: '酵母带 1 级违禁标记，随身带着会被当作违禁品处理；放进酒瓶后它就只作为发酵钥匙存在，不再单独取出'
    source: '据 KuchikamiWine.cs:530-536、1085-1112'
sources:
  - source: '口嚼制曲'
    detail: '把[[rld_rice_grain]]或本体的 `be_rice_fruit` 拖到带[处]标签的人才身上，消耗 1 份米换 1 份酵母；没有[处]则拒绝'
    probability: '只看[处]标签，不掷骰（据 KuchikamiWine.cs:662-773）'
  - source: '数据'
    detail: '价值 30，占 1×2 格，属于家用物品类'
    probability: '固定值（据数据与 KuchikamiWine.cs:20-34、489、508）'
related:
  - 'rld_rice_grain'
  - 'rld_shengdi_wine'
  - 'redlight_prison_cell'
notes: '识别酵母靠标签 `RLD_KUCHIKAMI_YEAST` 或 identifier，所以改过名的酵母也能启动发酵（据 KuchikamiWine.cs:619-643）。发酵完成后酵母会被销毁，不会返还；同一瓶已经成酒后再次触发改造会被挡下（据 KuchikamiWine.cs:1030、1085-1112、1368-1372）。'
---
