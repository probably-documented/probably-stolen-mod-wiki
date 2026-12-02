---
item_id: 'fce_cuisine_certificate'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'use'
    text: '读档或重载物品说明时，会按最近 10 条订单评价刷新口碑，写成“x.x/5（最近 n 位食客）”；还没有评价时显示“暂无评价”'
    source: '据 CertificateService.cs:22-51；CertificateProgressRules.cs:22-43；Runtime.cs:2143'
  - type: 'limit'
    text: '不再是预约门槛：勾选联系料理食客只看料理经营是否开通、有没有已拥有的料理台，拿不拿、摆不摆证书都不影响'
    source: '据 PatronReservationService.cs:56-78,123-148；Runtime.cs:1670'
  - type: 'story'
    text: '旧档里由旧证书承载的配方与评价记录会在读档时迁移，并重新刷写说明，不需要反复重建证书'
    source: '据 Runtime.cs:2143-2144,2235-2237；LegacyCertificateProgressRules.cs:8-36'
sources:
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 张；套装共 11 件，背包满时未领的保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_cuisine_manual'
  - 'fce_chef_cookbook'
  - 'fce_fishing_kitchen'
notes: '价格 500；品类 DOCUMENT；Width/Height 为 0，沿用原版便签的外形与图标；证书详情只读，不可当配方书翻页.(据 FishingCuisineExpansion.content.items.json:74-90；Runtime.cs:1477-1479,1520-1524)'
---
