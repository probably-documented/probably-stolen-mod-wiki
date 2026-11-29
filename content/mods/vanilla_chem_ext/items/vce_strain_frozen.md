---
item_id: 'vce_strain_frozen'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '双击(激活)取出一支菌种:基因组和四项性状与冻存时完全相同,可以无限次取用;取出的都是育种菌种,只能拿去接种,打碎只出蛋白质,产不出头孢菌素 C。'
    source: '据 Strain.cs:284-302,156-163;zh.csv:390,398-399'
  - type: 'process'
    text: '冻存靠冰箱冷冻区:菌种在 0°C 以下的冷冻区里过夜,会被整支替换成冻存罐,基因组、四项性状一起复制过去;冻存罐占 3×3,默认冷冻区只有 3×2,一般要先升级冰箱储物才能冻成。'
    source: '据 StrainFridgePatch.cs:9-25;Strain.cs:225-282;AntibioticTestKit.cs:99-139'
  - type: 'limit'
    text: '罐里存的是生产菌种的性状,但取出来的每一支都是育种菌种;想继续取头孢菌素 C,得另外留一支普通菌种,不能只靠这个罐子。'
    source: '据 Strain.cs:264-265,284-302,156-163'
sources:
  - source: '冰箱冷冻区'
    detail: '把普通菌种放进 0°C 以下的冷冻区并保证冰箱有电,当晚冻成冻存罐;冷冻区放不下 3×3 时菌种会留在原地,冻存失败。(据 StrainFridgePatch.cs:9-25;Strain.cs:256-282)'
  - source: '抗生素全套测试包'
    detail: '测试包会直接给一支随机基因组的冷冻菌种,外加发酵罐、4 支菌种、冰箱升级和几瓶诱变试剂,只用于调试。(据 AntibioticTestKit.cs:56-87,20-32)'
  - source: '展示台'
    detail: '展示柜里摆着一支冷冻菌种,只用于陈列。(据 ShowcaseKit.cs:334-336)'
related:
  - 'vce_strain'
  - 'vce_fermenter'
  - 'vce_antibiotic'
  - 'vce.antibiotic_notes'
notes: '价格 120,占 3×3;STORAGE;保存基因组与四项性状;冷冻标记 3 秒,菌种离开冷冻区约 3 秒后失效。(据 Strain.cs:18,26-28,120-121,186-223)'
---
