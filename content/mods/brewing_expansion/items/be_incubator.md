---
item_id: 'be_incubator'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进店里打开面板: 左边电源槽只放 1 件电池, 中间种子输入区与右边产物输出区各 12×12 格, 最右侧是说明纸条; 电池至少要能放出 12 kJ, 否则整晚不启动'
    source: '据 SeedIncubator.cs:54-84,153-166'
  - type: 'process'
    text: '入睡后每台各结算一次, 按输入区从上到下、从左到右逐颗处理: 1 颗本模组种子出 1 个对应果实, 1 颗原版种子出 2 份常规作物, 净水草种子出 2 个原版滤芯; 每晚处理颗数按最高一张酿酒证书 2/5/7/18/24 颗'
    source: '据 ModEntry.cs:90;SeedIncubator.cs:101-127,168-206;IncubatorRecipes.cs:15-23;BrewingCertificates.cs:10'
  - type: 'limit'
    text: '成功产出的夜晚整台只扣 12 kJ, 不按果实逐个扣; 输入区空着、完整产物放不下或电量不足时种子留在原处, 也不扣电; 同一台机器一天只结算一次'
    source: '据 SeedIncubator.cs:14,182-185,243-261,352-370'
  - type: 'use'
    text: '拿涡轮增压器(含进阶与超科技)点它, 当天可以立刻再孵一批, 同样扣 12 kJ, 处理上限按当前证书; 夜间结算不受影响, 照常再孵一次'
    source: '据 IncubatorTurboUse.cs:8-30;SeedIncubator.cs:129-151,173-180'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚进店, 货架坐标(0,0)摆着一台, 基础价 300; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:28;SeedIncubator.cs:55;FormalShop.cs:283-320）'
  - source: '开局补给'
    detail: '新手剧本的发家补给里就有一台, 还配好 100 度电卡直接插进电源槽; 选「新人酿酒师」开局则会再直接发一台（据 FormalTraits.cs:95-121,123-127）'
related:
  - 'be_basic_cert'
  - 'be_jasmine_seed'
  - 'be_brewing_hydroponic_guide'
  - 'be_brewing_manual'
  - 'be_liunian_ager'
notes: '价格 300, 占 2×3 格; 旧存档里的 3×3 版本载入时会自动缩成 2×3。(据 SeedIncubator.cs:55-59;MachineFootprints.cs:10-31)'
---
