---
item_id: 'gsx_fries'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品枪：10 毫米智能手枪，基础六项为火力 32、风格 55、可靠性 30、后坐力控制 45、人机工效 50、精度 68，维修 70；开导轨、弹匣、枪管和 3 个特殊槽。下挂是枪上自带，下挂槽被封死，斜握把、战术灯这类下挂件都装不上。'
    source: '据 GunsmithExpansion/Guns.cs:43、Guns.cs:55、Guns.cs:118、Guns.cs:135-209'
  - type: 'story'
    text: '它会说话：第一次在店里摆出来就自动“醒”，之后拖来拖去会抱怨（25 秒内被搬 4 次直接开骂），扔进垃圾桶、摆上展示、被卖掉各有专门台词，鼠标停在枪上还能看到它轮换的吐槽。'
    source: '据 GunsmithExpansion/Fries.cs:118-125、GunsmithExpansion/Fries.cs:284-340、GunsmithExpansion/Fries.cs:360-440、GunsmithExpansion/FriesVoice.cs:503-515'
  - type: 'sell'
    text: '唯一的上门卖家是马可：第 6 天起才可能出现，之后每次至少隔 12 天，且你已经有一把时就不来；他开价自带 −30% 让利，钱不够就白跑一趟。'
    source: '据 GunsmithExpansion/Fries.cs:440-492、GunsmithExpansion/Fries.cs:503-545'
  - type: 'process'
    text: '拆解走通用公式：按当前价值 ÷150 夹在 1 到 6 之间给枪械零件，再固定给 2 块废金属；基础价值 280 时是 1 个零件加 2 块废金属。'
    source: '据 GunsmithExpansion/Workshop.cs:200-216、GunsmithExpansion/Workshop.cs:218-240'
sources:
  - source: '马可（上门卖枪的顾客）'
    detail: '首次最早第 6 天，之后间隔至少 12 天，按 8% + 2%×逾期天数 逐日滚动；钱不够或你已有一把就不会成交（据 Fries.cs:440-466、Fries.cs:494-501）。'
    probability: '到点后每天 8% 起，逐日 +2%'
related:
  - 'gsx_ammo_10_reload'
  - 'gsx_mag_10_ext'
  - 'gsx_gilded_pistol'
  - 'gsx_five_seven'
  - 'gsx_carbine'
notes: '价格 280、占 4×3；WEAPON / FIREARM / MIDLINE，违禁 2 级，新建时状态「良好」，厂商登记为 meridian；打在 SLIDE_GUNS 名单里，能吃抛光套筒（据 Guns.cs:49、Guns.cs:81-105、Guns.cs:118、Guns.cs:209）。'
---
