---
item_id: 'be_basic_cert'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '持有即生效, 收在容器里也算: 种子孵化器每晚能处理 5 颗种子(无证书 2 颗, 中级 7, 高级 18, 顶级 24); 四十七来店时的种子颗数基础值也从 4 升到 7(实际还受外环声望与徽章调整)'
    source: '据 BrewingCertificates.cs:10,12-38;SeedIncubator.cs:191;FormalVisitors.cs:337'
  - type: 'process'
    text: '孵化器产出的本模组果实与荧光莓按证书抽品质分: 初级证为 −1／1／2 分各 10%／60%／30%, 无证书 30%／50%／20%, 往后中级 5%／50%／45%、高级 0%／30%／70%、顶级 0%／0%／100%'
    source: '据 IncubatorFruitQuality.cs:6-16;SeedIncubator.cs:228-230'
  - type: 'learn'
    text: '解除水培第 1 档(凡间)种子的固有不育, 收获时能返 1 颗种子; 第 2/3/4 档要对应中级/高级/顶级证书才解锁'
    source: '据 BrewingHydroponics.cs:159-171,316-339;NiniCertificates.cs:162-164'
  - type: 'limit'
    text: '多张证书只按最高的那张算, 不会叠加'
    source: '据 BrewingCertificates.cs:12-28'
sources:
  - source: '泥泥发放'
    detail: '把成酒卖给任意 NPC 都按基础价值累计证书进度, 累计满 1500 后泥泥(先买她的名片再打电话预约上门收购)到店时把初级证放到柜台; 柜台没空位就等下一次（据 NiniCertificates.cs:10,16-23,54-112;Localization/zh.csv:654）'
related:
  - 'be_incubator'
  - 'be_mid_cert'
  - 'be_high_cert'
  - 'be_top_cert'
  - 'be_nini_card'
  - 'be_brewing_hydroponic_guide'
notes: '价格 400, 占 3×2 格; 四张证书的花费依次为 1500／3000／7000／15000 点, 领取时从累计进度里扣除。(据 BrewingCertificates.cs:8-10,40-50;NiniCertificates.cs:10)'
---
