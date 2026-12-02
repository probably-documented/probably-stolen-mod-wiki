---
item_id: 'SnowKing_phone_card'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'use'
    text: '使用名片可以直接拨 2006，叫冰城批发员次日到店：整摊 85 折，按 1000¢ 预算只收食物和饮料；冰城仓专线冷却 1 天'
    source: '据 DeepIceCity.cs:523、730-778；据 README:149-158'
  - type: 'use'
    text: '完成瑞雪神秘世公子的拜访后，同一号码多出瑞雪咖啡分仓库：专送咖啡原料和饮品机，玩家没有饮品机时会带一台；瑞雪仓单独冷却 1 天，与冰城仓互不影响'
    source: '据 DeepIceCity.cs:523、751-778；据 README:154-158'
  - type: 'key-item'
    text: '持有名片就是 2006 专线的钥匙；还没有名片时，给乔·王尔德打电话选【深空冰城】，对话结束会把名片发到柜台上并解锁专线'
    source: '据 DeepIceCity.cs:252-283、783-793；据 README:149-150'
sources:
  - source: '乔·王尔德'
    detail: '电话里选【深空冰城】后触发发放，名片放到柜台并写入存档标记，之后 2006 联系人可用（据 DeepIceCity.cs:358-419、783-793）'
  - source: '深空冰城专线'
    detail: '两间分仓库各自约 1 天冷却、次日到店、整摊 85 折；批发员也收食物和饮料，预算 1000¢（据 DeepIceCity.cs:730-778；据 README:149-158）'
related:
  - 'SnowKing_recruit_note'
  - 'SnowKing_lemon_hammer'
  - 'SnowKing_recipe_book'
  - 'SnowKing_drink_machine'
  - 'SnowKing_order_icecity'
notes: '价格 0¢，占 2×1 格，物品类型为文档（据 DeepIceCity.cs:528、569）。README 说名片开局自动发放，但当前源码里只在王尔德电话选【深空冰城】后发放（据 DeepIceCity.cs:783-793）；以源码为准。'
---
