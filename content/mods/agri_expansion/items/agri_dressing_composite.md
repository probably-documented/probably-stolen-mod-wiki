---
item_id: 'agri_dressing_composite'
mod: agri_expansion
title: ''
usage:
  - type: 'use'
    text: '放进可激活槽位使用，一次耗 1 次（共 5 次）：立即稳定伤口，并让接下来的拾荒不再受伤，保护持续到下次睡醒；可以没受伤就提前使用，但不免疫其它伤害'
    source: '据 AgriFiberItems.cs:199-251,269-274;AgriDressingProtection.cs:19-37;AgriFiberMachine.cs:204'
  - type: 'process'
    text: '在纤维加工机里投入韧棉纤维×5＋止血藤×5＋医疗用品（普通）×1，切到「复合敷料」模式开机过夜；每轮耗电 10，成品满 5 次，名称会带（5/5）'
    source: '据 AgriFiberRules.cs:19-27;AgriFiberItems.cs:122-128,157-161;AgriFiberMachine.cs:204'
  - type: 'limit'
    text: '剩余次数越少越不值钱：5／4／3／2／1 次分别值 600／480／360／240／120，名称跟着显示；用尽后物品直接销毁，不能只留个空袋'
    source: '据 AgriFiberRules.cs:103-112;AgriFiberItems.cs:228-242'
sources:
  - source: '纤维加工机纺制'
    detail: '与三档布料、高级绷带共用纤维加工机，机器在博士柜台出售，价 300；医疗用品（普通）是原版材料，其余两样是本 mod 的纤维原料（据 AgriFiberRules.cs:19-27;AgriFiberMachine.cs:194,204,209-215）'
    probability: '条件齐备时每轮产出一件（据 AgriFiberRules.cs:83-86）'
  - source: '拾荒防护'
    detail: '每次使用都会把防护状态置为开，起床时自动清除；状态生效期间物品提示会显示「当前已有拾荒防护」，此时再用仍照常扣一次使用次数（据 AgriDressingProtection.cs:19-46;ModEntry.cs:81;AgriFiberItems.cs:271-274）'
    probability: '不涉及概率，使用即置为开启，起床时清除'
related:
  - 'agri_bandage_advanced'
  - 'agri_fabric_basic'
  - 'agri_uniform_scavenger'
  - 'agri_fiber_processor'
notes: '价格 600，占 2×2 格；防护只针对拾荒判定，其它伤害照常结算（据 AgriFiberItems.cs:270;AgriDressingProtection.cs:27）。'
---
