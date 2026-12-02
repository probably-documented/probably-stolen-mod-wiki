---
item_id: 'bg_sudoku_note'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '激活查看数独大图；把六个红点格的数字从上往下一行一行读，每行从左到右，得到的六位数是 193896.'
    source: '据 SupplyMerchant.cs:41-43、1049-1065'
  - type: 'use'
    text: '拨 193896 可约补给品商人第二天上门；约过一次后要等 4 天才能再约，电话簿里会显示剩余天数.'
    source: '据 SupplyMerchant.cs:40-44、660-700、762-805'
  - type: 'story'
    text: '补给品商人第一次上门、箱子被买走或柜台腾空后，他离场时把这张纸条留在前柜台，并开通 193896.'
    source: '据 SupplyMerchant.cs:435-445、1118-1128'
sources:
  - source: '补给品商人的第二条线索'
    detail: '第一条线索（0271 配空白名片）用过之后，商人首次上门且柜台不再有箱子时，离场留下数独纸条.(据 SupplyMerchant.cs:420-445、1118-1128)'
  - source: '电话预约'
    detail: '193896 是商人本人的号码，拨通后约次日上门，预约冷却 4 天.(据 SupplyMerchant.cs:762-805)'
related:
  - 'bg_blank_card'
  - 'bg_supply_box'
  - 'bg_pasteur_card'
notes: '价格 0、占 3×3 格、DOCUMENT 类；纸条不消耗。0271 是第一个一次性号码，193896 是之后可反复预约的号码。'
---
