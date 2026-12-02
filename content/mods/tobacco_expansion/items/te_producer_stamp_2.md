---
item_id: 'te_producer_stamp_2'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '放进印章机激活，再拖印章机到自己的一包自制香烟：公司改成「远日点星际」，整包按新公司重算价格。'
    source: '据 StampMachine.cs:150-204'
  - type: 'sell'
    text: '这家加成 20%：基础烟 100 → 120，风味烟按各自底价同样上浮两成；比帕斯泰尔的 0% 高一档，四枚里排第三。'
    source: '据 GameplaySettings.cs:27,29;ProducerLabels.cs:65,133'
  - type: 'limit'
    text: '只改公司修正，风味、瑕疵、真伪都不动；原来的一次性贴牌会被顶掉，旧公司价不再生效，也不与任何加成叠加。'
    source: '据 ProducerLabels.cs:68-83,100-137;StampMachine.cs:189-204'
  - type: 'order'
    text: '特殊委托的第二枚：同样要一周交满 7 个委托才出，清单换成 5 支远来档香烟，比第一枚高一个档位。'
    source: '据 SpecialCommissions.cs:60-93;OrderLine.cs:26,38,47'
sources:
  - source: 'xuxu 的特殊委托'
    detail: '委托线按凡间、远来、情思、遗光依次推进，每交满一周 7 单才出下一枚；这单要 5 支远来档香烟，要求真品且没有瑕疵，但不要求盖任何章。(据 SpecialCommissions.cs:60-93;OrderLine.cs:26-47;zh.csv te_manual_7_0)'
related:
  - 'te_producer_stamp_1'
  - 'te_producer_stamp_3'
  - 'te_producer_stamp_4'
  - 'te_producer_stamp_machine'
  - 'te_disposable_producer_label_2'
  - 'te_cigarette_regular'
notes: '价格 0，占 2×2 格；+20% 换算到基础烟是 100 → 120；印章本身不消耗，可一直当默认公司用。(据 GameplaySettings.cs:29;StampMachine.cs:44-59)'
---
