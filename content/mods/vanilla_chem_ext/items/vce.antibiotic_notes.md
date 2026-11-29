---
item_id: 'vce.antibiotic_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '第 1 步冷冻保种:冰箱冷冻区留出至少 3x3 空间,把菌种放进去并保证冰箱有电,第二天冻成冷冻菌种;双击冷冻菌种可取出一支相同的菌种,可反复取用。取出的菌种只能用来接种,打碎只会得到蛋白质,所以优质菌种要尽早冻存。'
    source: '据 zh.csv:428(abx_1);StrainFridgePatch.cs:9-25'
  - type: 'learn'
    text: '第 2 步诱变:从容器里量取约 5 毫升试剂,移到菌种上会被全部消耗;实际判定是 4.5-5.5 毫升且试剂纯度 90% 以上,用量不对或试剂不纯会让菌种劣化。酸、碱小幅变化;芬太、N-甲基碱、乙酸、乙酸乙酯大幅变化;梦帽菇萃取液多半变好;梦魇帽菇萃取液可能改变萃取目标;梦魔菌毒素改基因组;钚剧烈变化且略偏向变好。'
    source: '据 zh.csv:429(abx_2);StrainMutation.cs:18-20,124'
  - type: 'learn'
    text: '菌种性状表:纯度每 +1.0,抗生素片基础价 +5;产量每 +1.0,每轮收获 +10%;生长速度每 +1.0 加快 10%;碳源利用效率每 +1.0,每晚营养需求 -5 千卡;萃取目标分液相(无影响)、菌体表面(成品变毒药和二级违禁品)、菌丝胞内(成品变麻醉品和一级违禁品)。'
    source: '据 zh.csv:430(abx_traits);Antibiotics.cs:17;StrainTraits.cs:65-90,229,245'
  - type: 'learn'
    text: '附录讲抗药性:每支菌种有一组基因组(如 AGCTTAGCGATC),同一基因组的抗生素卖得越多越容易产生抗药性,产生后这组基因组的售价减半;基因组差异 30% 以上时旧抗药性不再起作用;停售一段时间抗药性会自行消失,也可以用梦魔菌毒素改基因组。'
    source: '据 zh.csv:431(abx_3)'
sources:
  - source: '进阶化学手册'
    detail: '手册的「抗生素育种笔记」一章收录同一篇正文,共用 abx_* 键;手册价 200,化学家开局自带。(据 GuideBook.cs:443-447;GuideBook.cs:2304-2322)'
  - source: '展示台'
    detail: '独立笔记物品只在展示台出现,正常玩法不流通;手册里有同样的章节。(据 ShowcaseKit.cs:408-421)'
related:
  - 'vce_strain'
  - 'vce_strain_frozen'
  - 'vce_antibiotic'
  - 'vce_fermenter'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类;克隆原版 handnote,正文与手册同名章节共用 abx_* 键。(据 HandNote.cs:15,36-38;Notes.cs:101-108)'
---
