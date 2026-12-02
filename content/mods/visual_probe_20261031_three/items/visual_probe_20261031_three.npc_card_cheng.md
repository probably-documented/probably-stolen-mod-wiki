---
item_id: 'visual_probe_20261031_three.npc_card_cheng'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'use'
    text: '名片本体: 原版 slip 的克隆, 标题(SLIP_TITLE)写「康陶食品」, 正文(SLIP_BODY)是 51751; 与原版便条同一套读写方式, 改的只有 id、名字与贴图'
    source: '据 NpcCardItems.cs:36-56、NpcRuntime.cs:55-62'
  - type: 'order'
    text: '拿到后 CardGiven 置位, 电话簿里出现联系人「康陶食品」, 号码 51751; 拨号可约「明天带货来」, 冷却 4 天, 已挂预约时再拨只会提示已排好'
    source: '据 NpcPhone.cs:29-31,157-199、NpcPhone.cs:276-374'
  - type: 'mod'
    text: '这张卡是康陶这条线的入场券: 有了联系人才能主动约他上门, 上门时货单从 30 条里抽 4-6 件(1-2 件是配料), 买价修正固定 -15, 带 8% 批发折扣'
    source: '据 NpcRuntime.cs:559-564,594-608,767-799、NpcStock.cs:11-16,82-96'
  - type: 'story'
    text: '第一次接待时递出: 开场对话读到第 3 句或进入交易时触发; 柜台优先、库存其次, 都放不下则挂起等本访内或读档补发, 名片由 NpcCardItems.CreateForDelivery 现场造一件'
    source: '据 NpcRuntime.cs:641-695、NpcCards.cs:104-179、NpcCardItems.cs:64-72'
sources:
  - source: '首次上门赠送'
    detail: '只在第一次到访时给, 判据是 Visits == 1; 卡片刻进前台柜台, 放不下退到库存, 都满则写进 pending/debt 键, 读档时重试. 若贴图或工厂缺失, 会退回原版 slip 的外观继续发放(据 NpcCards.cs:104-179,271-288、NpcCardItems.cs:31-34,64-72)'
    probability: '首访必给一张, 柜台与库存同时满时推迟到能放下为止'
  - source: 'F9 调试功能'
    detail: '测试版 F9 的 Special 下有「Queue Erika」把康陶排进当日来访, 以及「Reissue Erika card」直接补发名片(据 NpcRuntime.cs:136-143,170-176)'
related:
  - 'visual_probe_20261031_three.npc_card_yin'
  - 'visual_probe_20261031_three.jiangnan_osmanthus_cake'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.16_organic_caramel'
notes: '价格留空、品类留空, 占 2×1 格(贴图 32×16 像素, 每格 16px). 名字直接取店名「康陶食品」, 与饮冰室那张同构; SLIP_BODY 51751 就是 NpcPhone 里登记的电话号码. 名片本身不参与交易, 但康陶的 30 条货单、-15 买价修正与 8% 批发折扣都挂在由此打开的来电路径上(据 NpcCardItems.cs:16-62、NpcPhone.cs:157-199、NpcRuntime.cs:559-564,594-608).'
---
