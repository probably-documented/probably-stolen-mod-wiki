---
item_id: 'visual_probe_20261031_three.npc_card_yin'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'use'
    text: '名片本体: 直接克隆原版 slip(便条), 只换了 id 与贴图; 便条标题(SLIP_TITLE)写店名「饮冰室」, 正文(SLIP_BODY)是 85999, 查看这张纸就等于看到顾玉京的联系方式'
    source: '据 NpcCardItems.cs:36-56、NpcRuntime.cs:55-62'
  - type: 'order'
    text: '卡片到手时状态位 CardGiven 置位, 电话簿随即出现联系人「顾玉京」, 号码 85999; 拨过去能约她「明天带货来」, 约满一次后要等 4 天才能再约, 平时随机到访不受影响'
    source: '据 NpcPhone.cs:29-31,157-199、NpcPhone.cs:276-374、NpcCards.cs:90-102'
  - type: 'story'
    text: '第一次接待时递出: 到访次数为 1 时, 开场对话读到第 3 句(这次是她来电约时第 4 句)或进入交易时就触发赠送; 先塞前台柜台, 塞不下再放库存, 两处都满就挂起, 本访内或下次读档时补发'
    source: '据 NpcRuntime.cs:641-695、NpcCards.cs:104-179'
  - type: 'limit'
    text: '不吃、不标价、没有品类: 卡片不是食物, NpcCardItems 只设名字、标签与贴图, 数据里 price 与 categories 都是空的; 它也没挂进任何商贩货单, 只能从本人手里拿到'
    source: '据 NpcCardItems.cs:36-62、NpcRuntime.cs:55-62'
sources:
  - source: '首次上门赠送'
    detail: '赠送只在第一次到访时走(Visits == 1), 之后每次到访只刷新电话状态, 不再补卡; 前台与库存都满时记进 pending/debt 两个 modData 键, 读档时 RestorePending 一次性重试(据 NpcCards.cs:104-121,123-179、NpcCards.cs:181-223,271-288)'
    probability: '首访必给一张, 柜台与库存同时满时推迟到能放下为止'
  - source: 'F9 调试功能'
    detail: '测试版 F9 的 Special 下有「Queue Charlotte」把她排进当日来访, 另有「Reissue Charlotte card」直接补发一张(据 NpcRuntime.cs:136-169)'
related:
  - 'visual_probe_20261031_three.npc_card_cheng'
  - 'visual_probe_20261031_three.jiangnan_osmanthus_cake'
  - 'visual_probe_20261031_three.real_water_sparkling'
  - 'visual_probe_20261031_three.dairing_dairy_milkshake'
notes: '价格留空、品类留空, 占 2×1 格(贴图 32×16 像素, 每格 16px). 名字取的是店名「饮冰室」而不是人名「顾玉京」; SLIP_BODY 为 85999, 与 NpcPhone 里登记的电话号码一致, 电话冷却 4 天, 同时只挂一个预约. 代码里留着第二张名片(copy 2)的恢复链路, 但本版没有任何地方发放第二张, 每人只有这一张(据 NpcCardItems.cs:16-62、NpcCards.cs:10-33,225-269、NpcPhone.cs:194-199,354-374).'
---
