---
item_id: 'vce_device_gun'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在核装置装配台「枪式」页装配: 弹丸槽与靶块槽都要装裂变燃料, 两槽合计不超过 60 kg(铀按 52 mL/kg、钚按 50 mL/kg 折算); 发射药格需至少一捆炸药与硝化棉, 要求每 kg 弹丸 35 mL TNT(每捆炸药含 250 mL TNT), 每捆炸药需 100 份硝化棉(小/普通/大分别为 54/69/90 份), 不足时推力按立方衰减; 上、下惰层各最多 10 块金属锭或 50 kg 贫铀(合计按 20 锭/100 kg 封顶)。按「装配」后对应装料全部耗尽并生成装置。'
    source: '据 AssemblyBench.cs:327-331,646-707,868-893,1484-1531,2066-2164;zh.csv:698-700'
  - type: 'limit'
    text: 'K 值由带惰层临界质量算出的质量比、燃料浓度、铀钚混合、发射药系数、钚-240 提前起爆因子 exp(-钚-240占比/0.03) 与弹丸/靶块比(低于 0.5 时线性降低)相乘得到; 铀丰度以 50% 为标准, 高钚-240 增殖钚会吃提前起爆警告与当量惩罚; K<1 仍可装配但当量为 0, K>=1 时当量(kt)=0.99607×exp(8×(K-1))×维持时间, 维持时间=0.01×min(60,燃料kg)+0.05×惰层kg(μs)。'
    source: '据 AssemblyBench.cs:591-615,646-707;zh.csv:698-700'
  - type: 'use'
    text: '右键菜单有「核试验」与「点燃」: 核试验不消耗装置, 按当量×200 重算价值并立即发放其 1/10 的现金, 所有势力声望 -20, 当量>0 时次日起 7 天触发核恐慌囤货潮(当量>20 kt 时议价必成); 「点燃」直接进入结局 vce_vive_la_rev。'
    source: '据 AssemblyBench.cs:1933-1949,1994-2064;DeviceContextMenuLabelPatch.cs:22-38;NuclearPanic.cs:18-29,72-90;NuclearPanicBargainChancePatch.cs:9-14;zh.csv:700'
  - type: 'story'
    text: '首次装配出 K>1 的枪式装置后, 若已与革命军联络人接触且未报案, 次日会触发普里莫·杜鲁蒂的枪式里程碑来访。'
    source: '据 AssemblyBench.cs:2168-2171;RevRadical.cs:270-285'
sources:
  - source: '核装置装配台（枪式）'
    detail: '在装配台「枪式」页装入弹丸、靶块、惰层与发射药后按「装配」得到; 装料全部消耗, K、当量与维持时间写入运行时标签, 价格按实际当量×200 重算。(据 AssemblyBench.cs:1933-1991,2066-2164)'
related:
  - 'vce_assembly_bench'
  - 'vce_well_slug'
  - 'vce_well_target'
  - 'vce_well_tamper_top'
  - 'vce_dynamite'
  - 'vce_nitrocellulose_l'
  - 'vce.gun_device_notes'
notes: 'WEAPON 品类, 占 2×3, 违禁等级 3; 价格不固定, 运行时按当量×200/kt 重算(哑火为 0); 惰层含贫铀时换 _du 贴图, 否则 _metal; K、当量、维持时间分别存在 VCE_DEV_K_STR、VCE_DEV_YIELD_STR、VCE_DEV_T_STR 标签并显示在提示里。(据 AssemblyBench.cs:1933-1991,2086-2097)'
---
