---
item_id: 'ms_item_013'
mod: 'baishe.metalslug'
usage:
  - type: 'story'
    text: '第 8 天马可·罗西第一次上门谈生意, 三段对话谈完把相框留下; 背包或展示柜里已经有一件时这段剧情不再触发, 剧情件只有这一份'
    source: '据 MsStory.cs:21-93,111-150,161-223'
  - type: 'showcase'
    text: '摆进展示柜才开始生效: 第 9 天起, 没有进行中的远征, 且距上次触发满 3 天时, 展示柜客源会多出 MS 一类, 来客被替换成小队成员(马可, 塔马, 英里), 同一位不会来第二次'
    source: '据 MsVisits.cs:209-280;MsVisitPolicy.cs:69-78,111-125'
  - type: 'use'
    text: '它本身就是 MS 类特殊展示品: 柜里放着它时 MS 客源直接从小队里挑卖家, 等于把小队的上门渠道挂在展示柜上, 而不是摆在柜台上卖'
    source: '据 MsPhotoFrame.cs:8-28;MsCustomers.cs:122-127'
sources:
  - source: '第 8 天马可剧情'
    detail: '马可·罗西首次来访的对话结束时把相框塞进玩家背包, 背包满会留到下一个营业日重试 (据 MsStory.cs:27-93,111-150,211-220)'
  - source: '原版垃圾掉落表'
    detail: '同样以 0.8 权重登记在 junkTable, 剧情件拿到之前也可能先从容器里开出一件 (据 MsSupply.cs:50-70,181,208)'
related:
  - 'ms_item_009'
  - 'ms_item_010'
  - 'ms_field_manual'
notes: '价格 180, 占 2×2; 只带 MS 类型; FrameGranted 一旦置位就不再补发, 弄丢了只能靠垃圾掉落表再开一件 (据 MsStory.cs:27-52;据 MsSupply.cs:181)。'
---
