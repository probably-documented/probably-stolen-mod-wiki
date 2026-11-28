---
item_id: 'agri_takeaway_manual'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'note-slot'
    text: '打开外卖终端时自动放进便签槽；拿出来也能当普通文件携带，重新打开终端会另补一份'
    source: '据 AgriDeliveryMachine.cs:57-64,226-232;AgriDelivery.cs:88-109'
  - type: 'reference-sale'
    text: '便签写明普通外卖的算法：吸引力决定基础日销量，种类越多卖得越多，多台终端共享额度，未卖出的菜保留但仍会变质'
    source: '据 AgriDelivery.cs:107,223-231'
  - type: 'reference-order'
    text: '订单部分写着：每天早晨 3—6 张阵营订单、每张 1—3 道且每道 1—2 份、整单交付拿 1.5 倍资金与 1—3 点声望、次晨失效且不扣未提交物品'
    source: '据 AgriDelivery.cs:107,142-188,252-389'
  - type: 'reference-supply'
    text: '还写着工业化处理后可选供料农场，只供普通外卖、不自动交订单，以及「昨日账单为全店合计」「终端不耗电」'
    source: '据 AgriDelivery.cs:107;AgriDeliveryMachine.cs:297-314'
sources:
  - source: '随终端配发'
    detail: '打开外卖终端时由机器放进便签槽，代码里没有单独售卖入口（据 AgriDeliveryMachine.cs:57-64;AgriDelivery.cs:91-109）'
  - source: '正文来源'
    detail: '便签正文由 describe 函数在载入时重设，随语言切换换文本（据 AgriDelivery.cs:100-108）'
related:
  - 'agri_takeaway_terminal'
  - 'agri_food_packer_manual'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
notes: '它是 DOCUMENT、价格 0，数据里没有占格尺寸；说明只是便签，丢掉不会影响终端接单与结账（据 AgriDelivery.cs:93-98）。'
---
