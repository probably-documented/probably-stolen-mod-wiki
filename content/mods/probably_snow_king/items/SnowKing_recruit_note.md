---
item_id: 'SnowKing_recruit_note'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'use'
    text: '双击或使用便签，打开游戏原版的便签面板，看到标题「深空冰城在招商」、正文和落款；便签内容是固定的招商说明'
    source: '据 RecruitNote.cs:123-173；据 README:60'
  - type: 'quest'
    text: '按便签提示走招商流程：先给王德尔打电话咨询，拿到冰城名片后拨 2006 叫来批发员进货；便签本身只是线索道具，不能卖钱'
    source: '据 RecruitNote.cs:17-23、106；据 README:149-150'
sources:
  - source: '进店发放'
    detail: '第一次进店时自动做一张便签放到柜台，每个存档只发一次；玩家已经持有时补记标记、不再发（据 RecruitNote.cs:195-280；据 README:40-42）'
related:
  - 'SnowKing_phone_card'
  - 'SnowKing_lemon_hammer'
  - 'SnowKing_recipe_book'
  - 'SnowKing_order_icecity'
notes: '价格 0¢，用原版 handnote 模板，数据里没有占格和图标（据 RecruitNote.cs:15、106、provenance）。标题、正文、落款写在便签的三个字符串标签上，每次打开都会重写（据 RecruitNote.cs:123-149）。'
---
