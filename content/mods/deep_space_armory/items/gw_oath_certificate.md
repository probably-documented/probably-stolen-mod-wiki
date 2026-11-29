---
item_id: 'gw_oath_certificate'
mod: 'deep_space_armory'
usage:
  - type: 'story'
    text: '用 gw_oath_token 对少女使用并确认「为她戴上」：token 消耗 1 枚，写入 gw_oath_<角色 id> 标记，店里生成这张证书，夜记写下「与<名字>立下了誓约」并刷新成就。'
    source: '据 OathService.cs:130-162、OathWindow.cs:141-146'
  - type: 'story'
    text: '可誓约的只有代理人、破坏者、白烨戈、刽子手四人，且好感必须到 100；刽子手还要先走完她的第五章剧情。重复誓约或条件不足会被提示拦住，token 不会被扣掉。'
    source: '据 OathService.cs:13、OathService.cs:42-53、OathService.cs:76-86'
  - type: 'story'
    text: '证书的名称与描述在生成时按角色写死：名称是「誓约证书 · <名字>」，描述取 gw.oath.cert.desc.<角色 id>；代理人、破坏者、刽子手各有专属段落，白烨戈没有覆盖，回落到通用的「一纸誓约，不可出售。」。'
    source: '据 OathService.cs:164-188、Localization/zh.csv:1056-1059、Localization/zh.csv:1143、Localization/zh.csv:1201、Localization/zh.csv:1367'
  - type: 'limit'
    text: '价格 0、占 2×2，类型 DOCUMENT，带 IS_OWNED_TAG 与 IMPORTANT_TAG，出售不生钱；目录里注册的基础模板名称是「誓约证书 · ?」，实际到手的是按角色生成的那一份。'
    source: '据 OathService.cs:178-181、OathService.cs:190-202'
sources:
  - source: '誓约仪式'
    detail: '对少女使用誓约之证并确认后，Swear 扣掉 1 枚 token、写 gw_oath_<角色 id> 标记、按角色生成证书，再由 Delivery.Place 放进店里；token 本身来自任务板恋爱系列（完成 1 条与 2 条剧情线各 1 枚，7 条给 12 枚）或铁血礼包左格。（据 OathService.cs:130-162、JobBoard.cs:300-350、GiftBox.cs:78-84）'
related:
  - 'gw_oath_token'
  - 'gw_chibi_executioner'
  - 'gw_gift_ironblood'
  - 'gw_birch_letter'
notes: '价格 0、占 2×2；DOCUMENT，带 IS_OWNED_TAG 与 IMPORTANT_TAG；名称与描述在生成时按角色写入，基础模板里的「?」只是目录占位（据 OathService.cs:164-202）。'
---
