---
item_id: 'agri_bandage_advanced'
mod: agri_expansion
title: ''
usage:
  - type: 'use'
    text: '发现有未稳定的伤口时，把它放进可激活槽位使用：伤口立即稳定下来，整卷消耗；伤口已经稳定时无法使用，也不能像复合敷料那样提前当作防护'
    source: '据 AgriFiberItems.cs:199-210,216-226,264-267'
  - type: 'process'
    text: '在纤维加工机里投入韧棉纤维×3＋止血藤×2，切到「高级绷带」模式开机过夜；每轮耗电 10，配方固定，不需要别的耗材'
    source: '据 AgriFiberRules.cs:19-27;AgriFiberItems.cs:106-113;AgriFiberMachine.cs:204'
  - type: 'limit'
    text: '两种医疗成品都没有品质档，价格固定 240，不吃布料那套 100%／120%／150% 的品质加成；物品会挂上医疗用品标签并给予医疗熟练度'
    source: '据 AgriFiberItems.cs:169-175,184-186;AgriFiberRules.cs:113-118;AgriFiberMachine.cs:204'
sources:
  - source: '纤维加工机纺制'
    detail: '同一台纤维加工机切到「高级绷带」模式即可，机器在博士柜台出售，价 300；成品区放不下时这一轮不执行，原料不消耗（据 AgriFiberMachine.cs:194,204,209-215;AgriFiberProduction.cs:20-70）'
    probability: '条件齐备时每轮产出一件（据 AgriFiberRules.cs:83-86）'
  - source: '止血藤'
    detail: '止血藤是本 mod 的纤维原料，按小型、普通、大、巨大四档规格各计 1 件消耗；绷带不看规格与品质，只按件数收（据 AgriFiberRules.cs:19-27;AgriFiberItems.cs:69-74,86-99）'
    probability: '不涉及概率，规格与件数都不影响成品'
related:
  - 'agri_dressing_composite'
  - 'agri_fabric_basic'
  - 'agri_fiber_processor'
notes: '价格 240，占 1×2 格；稳定伤口之外没有别的恢复效果，也不会留下防护状态（据 AgriFiberItems.cs:216-226,264-267）。'
---
