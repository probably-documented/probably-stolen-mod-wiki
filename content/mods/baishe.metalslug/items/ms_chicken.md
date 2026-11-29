---
item_id: 'ms_chicken'
mod: 'baishe.metalslug'
usage:
  - type: 'process'
    text: '养在鸟窝里下蛋: 日龄满 3, 已下蛋少于 5, 距上次产蛋满 2 天后判定, 成功下 1 枚鸡蛋; 失败不占蛋位'
    source: '据 MsChicken.cs:613-639 与 MsChickenRules.cs:17-35'
  - type: 'process'
    text: '每天耗 300 热量; 连续 7 天不饿, 洁净不低于 60 且不拥挤就升 1 级, 最高 3 级, 中断清零'
    source: '据 MsChicken.cs:599-612 与 MsChickenRules.cs:118-125'
  - type: 'drag-target'
    text: '拖进篝火烤成 1 只烤鸡, 品质按上炉时的血量与篝火效率判定'
    source: '据 MsCampfire.cs:183-189, 286-291 与 MsRoastQuality.cs:24-30'
  - type: 'limit'
    text: '不能屠宰也不能配种; 血归零会跑掉, 不走原版死亡流程'
    source: '据 MsChicken.cs:28-93, 115-126, 593-597'
sources:
  - source: '鸡仔长大'
    detail: '鸡仔入窝满 3 天后每夜判定, 成功即替换成成年鸡并继承等级; 概率 30% 起, 失败 +1~20 (据 MsChicken.cs:613-639; MsChickenRules.cs:46-58)'
    probability: '每夜判定, 30% 起'
related:
  - 'ms_chick'
  - 'ms_bird_nest'
  - 'ms_item_081'
  - 'ms_campfire'
  - 'ms_roast_chicken'
notes: '2×2 格, 价格 250; 初始 100 血, 1000 饱食, 1000 体重; 一生最多下 5 枚蛋, 两次间隔 2 天 (据 MsChicken.cs:258-268; MsChickenRules.cs:17-35)。'
---
