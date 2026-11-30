---
item_id: 'ani_bear_sticker'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '在背包或柜台上双击（激活槽位）打开 Ani Info 终端，弹出的是 ani_info 纸页：下次来访、电话冷却、当前进度、隐藏剧情、发型与外套都写在上面；剧情结束后纸页只显示断线，不再刷新进度'
    source: '据 AniItems.cs:50-59、AniItems.cs:84-135'
  - type: 'showcase'
    text: '放进展示柜时，每贴一张，展示柜预测里的拾荒客（scavGeneral）权重就多 20；想凑拾荒客客流可以拿它占一格'
    source: '据 Patch_ShowcasePrediction.cs:20-41'
  - type: 'limit'
    text: '带 NOT_FOR_RESALE 标签、标价 8，标价只影响估值，不能当普通商品摆出去倒卖；每个存档只在第 1 幕结束时发一张'
    source: '据 AniItems.cs:47-48、AniItems.cs:191-224；AniStages.cs:786-801'
sources:
  - source: '第 1 幕结束的赠礼'
    detail: '她第一次到店收下任意材料或工具、第 1 幕完成时，先给一张写着 9912050 的字条，再把这张贴纸放到柜台前；柜台和背包都放不下时不记为已发放'
    probability: '每个存档 1 张（据 AniStages.cs:786-802；AniItems.cs:191-224）'
related:
  - 'ani_mech_heart'
  - 'ani_pod_transcript'
  - 'ani_miner'
notes: '单价 8、占 1×1；物品标了 NOT_FOR_RESALE，标价只用于估算价值（据 AniItems.cs:47-49；data 形状 1×1）。'
---
