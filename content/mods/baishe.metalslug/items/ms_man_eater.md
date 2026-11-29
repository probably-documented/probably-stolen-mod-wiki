---
item_id: 'ms_man_eater'
mod: 'baishe.metalslug'
usage:
  - type: 'process'
    text: '当生产机用: 内部 6×2 里放 1 份生草剂 (ms_item_062), 店铺结算过夜时吃掉它并产出 2 份鸡饲料; 输出格放不下时整批作废且不扣原料; 同一台机器一天只结算一次'
    source: '据 MsChickenFarm.cs:45-53,76-127,129-137; MsItemCatalog.cs:232-235'
  - type: 'sell'
    text: '整台当 TOOL 卖, 基础价 250; 菲奥周五的固定货单每单带 1 台, 是常规买到的唯一途径'
    source: '据 MsItemCatalog.cs:13; MsFioWeekly.cs:12,14-25,41-62'
  - type: 'limit'
    text: '不发电也不吃电: 与篝火共用 MsChickenFarm 的机器骨架, 但每天的触发只检查有没有生草剂, 没有燃料或电量门槛'
    source: '据 MsChickenFarm.cs:45-53,83-101'
sources:
  - source: '菲奥周五货单'
    detail: '第 9 天起且已拿到相框后, 周五上门一次, 固定货单里食人花 1 台; 柜台放不下时下次只补差额 (据 MsFioWeekly.cs:12,14-25,41-62,105-199)'
    probability: '每单 1 台'
related:
  - 'ms_item_062'
  - 'ms_chicken_feed'
  - 'ms_bird_nest'
  - 'ms_campfire'
notes: '3×2 格, 价格 250; TOOL|MS, 掉落类 equipment 因此不注册任何掉落表; 产出饲料可放进鸟窝喂鸡 (据 MsItemCatalog.cs:13; MsSupply.cs:180,185-192)。'
---
