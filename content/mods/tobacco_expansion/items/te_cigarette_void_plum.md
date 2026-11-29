---
item_id: 'te_cigarette_void_plum'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '1 份烟丝、2 张卷烟纸、1 份虚空李提取液, 4 电; 没放提取液时机器只会出基础烟, 做不出这一档'
    source: '据 Machines.cs:355-386'
  - type: 'order'
    text: '第 4 枚印章的特殊委托要 5 件遗光档烟酒, 虚空李与星尘莓二选一凑数; 珍稀级普通委托只要求不低于 2 档, 也收'
    source: '据 SpecialCommissions.cs:74-91;OrderLine.cs:45-52;OrderGeneration.cs:186-190'
  - type: 'limit'
    text: '多年生试验委托要求基础烟与每种风味烟各 1 件, 且生产商标记必须是 4 级印章（xuxu外环公司）, 空手卷的型号交不了'
    source: '据 SpecialCommissions.cs:43-57'
  - type: 'sell'
    text: '遗光档可验真, 普通与上层烟贩的库存约一半是赝品、下层烟贩八成; 赝品成交五折, 瑕疵品再七折'
    source: '据 Visitors.cs:491-494;Rules.cs:368-371'
sources:
  - source: '制烟机'
    detail: '提取液取自虚空李果实或酿酒拓展的果浆, 针管用果实只够一包、用果浆可抽两次; 成功制烟后针管消耗（据 ToolActions.cs:136-154,216-271;Machines.cs:404-421）'
  - source: '烟贩'
    detail: '遗光档起始约 1%, 连败会往上涨, 抽中后归零; 遗光只有虚空李、星尘莓两款, 抽中档位后各占一半（据 VendorOddsRules.cs:9-12;VendorQuality.cs:36-52;Visitors.cs:488-492）'
related:
  - 'te_cigarette_stardust_berry'
  - 'be_void_plum_fruit'
  - 'be_void_plum_seed'
  - 'te_cigarette_machine'
  - 'te_producer_stamp_machine'
notes: '底价 900, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（900 → 720）, 1／2／3／4 级印章依次是原价、+20%、+40%、+80%; 瑕疵 -30%。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;StampMachine.cs:180-204)'
---
