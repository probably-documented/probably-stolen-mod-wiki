---
item_id: 'vce_well_tamper_top'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「枪式」页的上惰层槽, 位于弹丸上方: 是容量 2600 mL 的惰层容器, 拖入液体容器倒入铀-235 占铀总量<0.5%的尾料/贫铀(按 52 mL/kg 折算, 槽容量相当于 50 kg); 贫铀判定只看槽内铀-235与铀-238的比例, 其它液体不计入惰层质量。'
    source: '据 AssemblyBench.cs:349,570-589,617-631;AssemblyWellTransferPatch.cs:13-49;zh.csv:793,803'
  - type: 'drag-target'
    text: '也可直接把带 INGOT_PURITY_TAG 的金属锭拖进槽里(槽内必须没有液体): 每锭 1 kg、最多 10 块; 放入后金属锭消失并记录其纯度, 槽中有锭时不能再倒液体(提示先取锭清空); 点「取锭」按后进先出退回原纯度金属锭, 背包满时退不出的会被销毁。'
    source: '据 AssemblyBench.cs:1484-1531,1533-1587;AssemblyIngotWellPatch.cs:20-26;AssemblyWellTransferPatch.cs:25-31;zh.csv:803,819'
  - type: 'process'
    text: '上惰层与下惰层的数值相加后计入枪式临界质量修正: 每块金属锭按 ingots/20 封顶减少 10% 临界, 贫铀按 duKg/100 封顶(对铀临界最多减 61.538%, 对钚最多减 40%), 两项合计后临界系数下限 5%; 槽内装了锭就只按锭算, 不叠加同一槽的贫铀液体。'
    source: '据 AssemblyBench.cs:570-589,617-631,653,661,872-873;zh.csv:699,803'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化和每秒补齐时自动把上惰层凹槽放进「枪式」页的上惰层槽, 凹槽不可取出; 它与下惰层槽分别计算后相加, 合计最多按 20 锭/100 kg 计。(据 AssemblyBench.cs:570-589,617-631,1284-1321,1323-1354)'
related:
  - 'vce_well_tamper_bot'
  - 'vce_well_slug'
  - 'vce_well_target'
  - 'vce_assembly_bench'
  - 'vce_device_gun'
  - 'vce.gun_device_notes'
  - 'vce_isotope_separator'
notes: '价格 0, 占 2×1; TOOL; 容量 2600 mL(50 kg 贫铀), 最多 10 块金属锭; 上、下惰层各 2600 mL/10 锭, 合计最多计 100 kg 贫铀/20 锭; 只用于「枪式」页, 与其它惰层槽共用同一套贫铀/金属锭判定。(据 AssemblyBench.cs:345-351,1381-1414,570-589)'
---
