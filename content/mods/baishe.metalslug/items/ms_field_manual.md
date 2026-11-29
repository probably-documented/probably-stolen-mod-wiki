---
item_id: 'ms_field_manual'
mod: 'baishe.metalslug'
usage:
  - type: 'use'
    text: '在前台或背包里激活就能翻开, 是一本 11 页的手绘笔记: 养鸡 3 页、机器 3 页、酿造 3 页、载具 2 页, 页边有 ERI 和 TARMA 的批注; 角色读不了书时(HealthData.CanRead 为假)激活无效'
    source: '据 MsActivationService.cs:5-13,24-53; MsFieldManual.cs:63-72,188-270; BaiSheMetalSlug.Manual.pages.json'
  - type: 'story'
    text: '菲奥剧情里把 5 瓶 5 罐全买下就随货附赠一本; 那趟背包塞不下或没入库的话, 会在下一次接待时重试补发, 不会重复收费'
    source: '据 MsFioStory.cs:165-173,315-343,376-402'
  - type: 'limit'
    text: '没有别的获取渠道: 本 mod 的客户名单都把它拉黑, 沙漠劫匪也不翻它; 玩家缺书时杰克逊的常规库存会摆一本出来, 照 100 的估值卖'
    source: '据 MsDoctorStock.cs:8-27,71-91; MsCustomers.cs:278,311-324; MsDesertRobber.cs:284'
sources:
  - source: '菲奥的剧情赠品'
    detail: '第 9 天菲奥上门卖瓶罐, 10 件买空后直接把书塞进玩家背包（据 MsFioStory.cs:99-101,336-343,376-402）'
  - source: '杰克逊的常规库存'
    detail: '发明家常规补货时, 若玩家没有这本书、柜台上也没有, 就上架一本（据 MsDoctorStock.cs:8-27,71-91）'
related:
  - 'ms_empty_potion_bottle'
  - 'ms_empty_gene_jar'
  - 'ms_item_060'
  - 'ms_chicken'
  - 'ms_campfire'
notes: '价格 100, 占 2×3 格; DOCUMENT、IMPORTANT_TAG、GUIDE_PAPER_TAG, 不能出售也不能被抢; 每次刷新会把价值固定回 100。(据 MsFieldManual.cs:38-52; MsLocale.cs:135-139)'
---
