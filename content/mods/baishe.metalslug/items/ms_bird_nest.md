---
item_id: 'ms_bird_nest'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '把鸡蛋放进鸟窝, 每晚结算一次: 先按 35% 腐坏掷一次, 腐坏变臭鸡蛋, 否则孵出鸡仔; 蛋必须在窝里过夜, 背包与柜台里的蛋不结算'
    source: '据 MsChicken.cs:657-677 与 MsChickenRules.cs:60-67'
  - type: 'drag-target'
    text: '把螃蟹或蛇拖到鸟窝上扩容: 螃蟹 +2 宽, 蛇 +2 高, 每轴最多 5 次, 内部从 6×6 最大到 16×16'
    source: '据 MsNestUpgrades.cs:142-211 与 MsChickenRules.cs:82-94'
  - type: 'use'
    text: '当鸡窝用: 鸡仔与鸡拖进去, 饲料和食物也放进去, 每晚结算饥饿, 长大与产蛋'
    source: '据 MsNestService.cs:130-136, 201-222 与 MsChickenFarm.cs:61-64'
  - type: 'limit'
    text: '不会逃跑也不能屠宰: 逃跑率固定 0, 屠宰面板隐藏, 屠宰槽拒绝放入; 里面的鸡只能走篝火'
    source: '据 MsNestService.cs:9-21, 142-153 与 MsChicken.cs:28-93'
sources:
  - source: '菲奥周五货单'
    detail: '菲奥第 9 天起并拿到相框后在周五上门, 固定货单里鸟窝 1 件; 柜台放不下时只补差额 (据 MsFioWeekly.cs:14-25, 51-62; MsTradePolicy.cs:51)'
    probability: '每单 1 件'
related:
  - 'ms_chick'
  - 'ms_chicken'
  - 'ms_chicken_feed'
  - 'ms_crab'
  - 'ms_snake'
  - 'ms_item_081'
notes: '3×2 格, 价格 50; 内部默认 6×6, 另有 3×2 的清洁机器人槽; 不能屠宰, 逃跑率为 0 (据 MsBirdNest.cs:33-39; MsNestService.cs:9-21, 190-196)。'
---
