---
item_id: 'vce_uranium_ore'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '用搅拌机打碎可得约 500 毫升含铀-235 与铀-238 的混合液, 装配规程写的流程是铀矿石粉碎、过滤后得铀液(52 mL 折 1 kg); 每块生成时铀-235 占铀总量随机为 4.0%-5.5%, 换算体积四舍五入到 0.1 毫升, 其余全部是铀-238, 所以每块的丰度略有不同。'
    source: '据 UraniumOre.cs:9-11,43-51;zh.csv:696,724'
  - type: 'process'
    text: '铀液交给激光同位素分离机: 500-2000 MW 为提纯档, 最高把铀-235 提纯到 60%, 铀-235 低于 0.5% 的尾料留作贫铀惰层; 2000 MW 以上进入增殖档, 按 1.5:1 消耗铀产出钚; 2600 MW 以上且铀槽无铀、只放 99% 以上纯水时改产压缩氘化锂。'
    source: '据 zh.csv:696,703,769;IsotopeSeparator.cs:728-872'
  - type: 'story'
    text: '与革命军联络线绑定: 拿到联络卡后拨 51904 预约, 革命军成员次日上门供货, 每次在台面上摆出 6 块铀矿石(单价 250); 第一次成功提纯铀矿石后, 次日普里莫·杜鲁蒂来访送 4 块铀矿石; 首次装配出 K>1 的枪式或内爆式装置后的里程碑来访也各送 4 块。'
    source: '据 RevRadical.cs:389-450,626-679,223-246,713-730,766-784,833-851'
sources:
  - source: '革命军供货'
    detail: '革命军联络人每次上门供货都在台面上摆出 6 块铀矿石出售; 首次供货还免费送枪式装置装配规程与一台装着激光同位素分离机、核装置装配台的 machine_bay。(据 RevRadical.cs:626-679,1121-1142)'
  - source: '革命军里程碑赠礼'
    detail: '第一次成功提纯铀后, 次日普里莫·杜鲁蒂来访并免费送 4 块铀矿石; 首次装配出 K>1 的枪式装置或内爆式装置后的里程碑来访同样各送 4 块铀矿石。(据 RevRadical.cs:223-246,713-730,766-784,833-851;RevRadicalCard.cs:69-88)'
related:
  - 'vce_card_rev_radical'
  - 'vce_isotope_separator'
  - 'vce_assembly_bench'
  - 'vce.gun_device_notes'
  - 'vce.implosion_device_notes'
notes: '价格 250, 占 3×2; MATERIAL 与 BASIC_MATERIAL 品类; 带 ORE_TAG, 固态金属音效; 每块生成时含 500 mL 铀-235/铀-238 混合液, 铀-235 体积占 4.0%-5.5% 随机(取 0.1 mL)。(据 UraniumOre.cs:9-11,28-33,43-51)'
---
