---
item_id: 'te_producer_stamp_machine'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击打开：左侧四格各放一枚印章，右侧对应的下拉框选「关闭」或「激活」，同时只能有一枚处于激活状态。'
    source: '据 StampMachine.cs:60-83,235-274'
  - type: 'drag-target'
    text: '把印章机拖到自己的一包自制香烟上：公司改成激活那家的名字，按它的加减价重算，一次性贴牌和旧公司修正一起清掉。'
    source: '据 StampMachine.cs:180-204;ProducerLabels.cs:68-83'
  - type: 'limit'
    text: '没激活印章、目标不是自制香烟、或目标不在自己库存里时，拖上去不生效；机器和槽里的印章都不消耗，可以一直重复盖。'
    source: '据 StampMachine.cs:139-187,189-204'
  - type: 'order'
    text: '在辰子香烟商店柜台买，固定货位，50 一件；外环区声望掉到 −60 以下商店关门，就买不到了。'
    source: '据 TobaccoShopLayout.cs:120-124;StampMachine.cs:46;OuterTobaccoReputation.cs:44'
sources:
  - source: '辰子香烟商店'
    detail: '柜台的固定货位，每次到店重新上架，可以买多台；不需要特殊委托或声望门槛，商店开着就能买。(据 TobaccoShopLayout.cs:120-124;TobaccoShop.cs:230-248,293-341)'
related:
  - 'te_producer_stamp_1'
  - 'te_producer_stamp_2'
  - 'te_producer_stamp_3'
  - 'te_producer_stamp_4'
  - 'te_disposable_producer_label_1'
  - 'te_cigarette_regular'
notes: '价格 50，占 1×2 格，品类 HOUSEHOLD_GOOD；不耗电，只认自制香烟（基础烟、16 种风味烟与雪茄）；激活项记在机器上，印章留在槽里。(据 StampMachine.cs:44-58,139-148;Rules.cs:297-306)'
---
