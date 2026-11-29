---
item_id: 'pcrepair.collection.golden_xiya'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜只作陈列，当前没有任何数值效果；数据里给它留了电子产品拓展的联动接口（ApiVersion 1，可读 Acquired 与 Displayed），具体怎么用在那个 mod 手里。'
    source: '据 CollectionIntegration.cs:31-33、CollectionIntegration.cs:60-67、Localization/zh.csv:51'
  - type: 'order'
    text: '第 45 天起可接下层装机佬的 T4 服务器交付委托：把 T4 服务器机体、1 枚完整 T4 CPU、1 枚完整 T4 48GB 内存放上柜台，三件分开摆或组装成整台都行，整机不能多装别的件；货款按服务器议价值和其它委托一样结算，手办是货款之外额外送的。'
    source: '据 CollectionQuestRules.cs:8、CollectionBusinessAdapter.cs:341-417、Localization/zh.csv:101-102'
  - type: 'use'
    text: '取出不收费，藏品从展位回到工作间储物箱；它只是陈列品，不参与装机，也不能当配件或物资箱塞进机器。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、NativeItemCodec.cs:627-631'
sources:
  - source: '下层装机佬的交付委托'
    detail: '第 45 天起出现；交付物是全新 T4 服务器三件套，报价用的整机配置与交付要求一致（CPU 与 48GB 内存各一件）。每档只给一次，交付完委托不再刷出。（据 CollectionQuestRules.cs:37、CollectionBusinessRuntime.cs:1204、CollectionBusinessAdapter.cs:341-383、Localization/zh.csv:49）'
    probability: '唯一来源'
related:
  - 'pcrepair.server_case_t4'
  - 'pcrepair.component_cpu_t4'
  - 'pcrepair.component_ram_t4'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×3 格。数据里没有配件品类，也不带显卡或 CPU 标签——它只做陈列。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:48、CollectionItemDefinitions.cs:258-275）'
---
