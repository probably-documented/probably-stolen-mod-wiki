---
item_id: 'vce_salt_ore'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '接上液体容器, 把盐矿石放进搅拌机里打碎: 每块出 80 毫升食盐液, 以及 4 毫升物理污染物、3 毫升矿物质; 任何搅拌机都能打, 化学模组少时按原版规则损耗一部分。'
    source: '据 SaltOre.cs:29-33,81-84;README.md:242'
  - type: 'process'
    text: '打出的食盐液按 0.3 倍体积兑水后放进电解机的原料槽, 装上能量电池过夜: 每 1 毫升食盐耗 0.3 毫升水, 在原料容器里留下 1 毫升碱, 两侧气罐收氢气和氯气各 0.5 毫升; 每晚最多处理 240 毫升食盐。'
    source: '据 Electrolyzer.cs:361-375,472-489'
sources:
  - source: 'GP 矿业订购'
    detail: '打电话向 GP 矿业订: 6 块 1 天送到, 12 块 2 天送到, 12 块那档要先累计花满 350 解锁; 和金属矿石共用快递员、批发价和 5 天冷却, 到货后矿石进店里待售。(据 SaltOre.cs:11-25;SaltOrderCourierPatch.cs:26-42;README.md:242)'
related:
  - 'vce_electrolyzer'
  - 'vce_gas_canister'
  - 'vce.electrolysis_notes'
  - 'vce.ore_notes'
notes: '价格 15, MATERIAL 与 BASIC_MATERIAL 品类, 占地 3x2; 一块含 80 毫升食盐、4 毫升物理污染物、3 毫升矿物质; 也能在展示台里找到。(据 SaltOre.cs:9,29-33,81-84;ShowcaseKit.cs:336)'
---
