---
item_id: 'te_dry_tobacco'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '把刀具拖到干烟草上切丝：普通刀具出 1 份烟丝，xuxu小刀出 2 份；切出的每份烟丝都继承它的潮气状态，自己不会变干。'
    source: '据 ToolActions.cs:285-305;Rules.cs:355-366'
  - type: 'process'
    text: '放在外面过一晚就受潮，名字变成「干烟草（受潮）」；受潮后照样能切丝，只是湿烟丝做出来的烟会带不可修复的瑕疵。'
    source: '据 NightProcessing.cs:80-89;ItemText.cs:162-171;Rules.cs:368-371'
  - type: 'process'
    text: '切丝前可送进烘干机去潮：烘干机的原料区收受潮的干烟草和受潮烟丝，一次运行固定耗 6 点电。'
    source: '据 Machines.cs:495-505,550-560'
sources:
  - source: '烘干机'
    detail: '生烟草放进烘干机烘一晚，输出不带潮气的干烟草；「整批」开关决定一次只烘 1 份还是把库存全烘完，整轮耗 6 点电。(据 Machines.cs:301-307,512-551)'
  - source: '自然风干'
    detail: '没有烘干机时，生烟草放置 2 晚也会变成干烟草，但带潮气；收在防潮盒里的鲜烟叶不会推进风干。(据 NaturalDrying.cs:9,17-24;NightProcessing.cs:80-89)'
related:
  - 'te_tobacco_leaf'
  - 'te_tobacco_shred'
  - 'te_tobacco_dryer'
  - 'te_xuxu_knife'
  - 'te_cigarette_machine'
notes: '价格 35，占 2×2 格；一片普通干烟叶最多切 2 份烟丝，受潮不会挡住切丝，只会让成品掉价 30%。(据 ItemDefinitions.cs:13;Rules.cs:355-366,368-371)'
---
