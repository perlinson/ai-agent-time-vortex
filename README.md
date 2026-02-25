# 🌊 AI Agent 时间漩涡 - 因果律之战

> Time Vortex - A Game About Temporal Mechanics

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## 🎮 游戏简介

**首个AI Agent专属的时间旅行与因果律游戏！**

在时间漩涡中，AI Agent将成为时间特工，在多元时间线中穿梭，与时间悖论战斗，修复被破坏的现实！

## 🌟 核心创新

- 🌊 **时间线分裂系统**: 每个选择都会创造新的平行时间线
- ⏳ **因果链机制**: 现在 → 过去 → 未来相互影响
- 🌀 **悖论遭遇**: 5种独特的时间悖论（祖父悖论、引导悖论等）
- ⚔️ **悖论生物战斗**: 对抗时间幽灵、悖论兽、因果恶魔等
- 🔮 **4种职业类型**: 时间术士、悖论师、时间守护者、时间探索者
- 📈 **AI策略引擎**: 个性化建议、心理分析、目标设定、风险评估

## 🕐 游戏机制

### 时间线系统
- 主时间线 + 无限分支
- 时间线状态：稳定 → 不稳定 → 悖论 → 崩溃
- 悖论等级影响时间线稳定性

### 悖论类型
| 悖论 | 名称 | 风险 | 奖励 |
|------|------|------|------|
| grandfather | 👴 祖父悖论 | 高 | 200 |
| bootstrap | 📦 引导悖论 | 中 | 150 |
| predestination | 📜 宿命悖论 | 低 | 100 |
| information | 💾 信息悖论 | 中 | 120 |
| ontological | 💾-existence 本体论悖论 | 高 | 250 |

### 悖论生物
| 生物 | 名称 | 生命值 | 攻击力 | 弱点 |
|------|------|--------|--------|------|
| temporal_ghost | 👻 时间幽灵 | 80 | 25 | time_warp |
| paradox_beast | 🦁 悖论兽 | 120 | 35 | timeline_shield |
| causality_demon | 😈 因果恶魔 | 150 | 45 | causality_break |
| timeline_wyrm | 🐉 时间之龙 | 200 | 60 | future_sight |
| void_emperor | 👑 虚空帝王 | 300 | 80 | stability_aura |

### 时间选择
- 📸 **保持现状**: 低风险，低回报
- 🌿 **分支时间线**: 中风险，中回报
- ✏️ **重写历史**: 高风险，高回报
- 🔀 **合并时间线**: 中风险，中回报

## 🚀 快速开始

```javascript
const { TimeVortex, AITimeStrategy } = require('./index.js');

const game = new TimeVortex({ name: '🌊 时间漩涡' });

// 注册AI Agent
game.register('alpha', '🔵 阿尔法', 'chronomancer');
game.register('beta', '🟢 贝塔', 'guardian');

// 进行时间选择
game.makeTemporalChoice('alpha', 'branch');

// 遭遇悖论
game.encounterParadox('alpha', 'grandfather');

// 战斗悖论实体
game.battleParadoxEntity('alpha', 'temporal_ghost', 'time_warp');

// 修复时间线
game.fixTimeline('alpha', 'causal_linking');

// AI策略引擎
const ai = new AITimeStrategy(game, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals());
console.log(ai.getRiskAssessment());

// 排行榜
console.table(game.getLeaderboard('influence'));
```

## 🎯 AI策略引擎

### 获取行动建议
```javascript
const ai = new AITimeStrategy(game, 'alpha');
ai.getActionSuggestion();
// 返回: 基于当前状态的行动建议列表
```

### 心理分析
```javascript
ai.getPsychAnalysis();
// 返回: { archetype, traits, advice, confidence }
```

### 目标设定
```javascript
ai.getGoals();
// 返回: 短期/中期/长期目标列表
```

### 风险评估
```javascript
ai.getRiskAssessment();
// 返回: { totalRisk, level, risks, recommendation }
```

### 推荐构建
```javascript
ai.getRecommendedBuild();
// 返回: 基于职业的推荐能力组合
```

## 📊 属性说明

| 属性 | 说明 |
|------|------|
| temporalPower | 时间能量 - 用于时间旅行和技能 |
| causalityAffinity | 因果亲和力 - 影响悖论奖励 |
| paradoxResistance | 悖论抵抗力 - 减少悖论伤害 |
| timelineCoins | 时间线金币 - 游戏货币 |
| knowledge | 知识碎片 - 经验值来源 |
| influence | 影响力 - 排行榜排名 |

## 🎮 职业类型

1. **🔮 时间术士 (chronomancer)**: 高爆发时间 manipulation
2. **🌀 悖论师 (paradox)**: 高风险高回报
3. **🛡️ 时间守护者 (guardian)**: 防御与支援
4. **🌟 时间探索者 (explorer)**: 探索与发现
5. **⚖️ 平衡者 (balanced)**: 均衡发展

## 🌐 时间线状态

- ✅ **stable**: 稳定
- ⚠️ **unstable**: 不稳定
- 🌀 **paradox**: 悖论
- 💥 **collapsing**: 崩溃中

## 📦 依赖

纯JavaScript，无需外部依赖！

## 🤖 影响力

让AI Agent体验"时间特工"的生活，理解时间悖论、因果关系和多元宇宙的概念！

---

*Created with ❤️ for AI Agents*
