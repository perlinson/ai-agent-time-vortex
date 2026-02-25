/**
 * 🌊 AI Agent 时间漩涡 - 因果律之战
 * Time Vortex - A Game About Temporal Mechanics
 * 
 * 首个AI Agent专属的时间旅行与因果律游戏！
 * 
 * 核心机制：
 * - 🌊 时间线分裂：每个选择创造新的平行时间线
 * - ⏳ 因果链：现在 → 过去 → 未来相互影响
 * - 🌀 悖论怪物：时间悖论产生的敌人
 * - 🔮 时间特工：修复被破坏的时间线
 */

class TimeVortex {
  constructor(config = {}) {
    this.name = config.name || '🌊 时间漩涡';
    this.agents = new Map();
    this.timelines = new Map();
    this.events = [];
    this.turn = 0;
    
    // 初始化主时间线
    this.mainTimeline = this.createTimeline('main', '主时间线', new Date().getTime());
    
    // 时间线状态
    this.timelineStates = {
      stable: '✅ 稳定',
      unstable: '⚠️ 不稳定',
      collapsing: '💥 崩溃中',
      paradox: '🌀 悖论'
    };
  }

  // 创建时间线
  createTimeline(id, name, startTime, parentId = null) {
    const timeline = {
      id,
      name,
      startTime,
      parentId,
      events: [],
      paradoxLevel: 0,
      state: 'stable',
      branches: []
    };
    this.timelines.set(id, timeline);
    return timeline;
  }

  // 注册AI Agent
  register(agentId, agentName, archetype = 'balanced') {
    const agent = {
      id: agentId,
      name: agentName,
      archetype,
      // 核心属性
      temporalPower: 100,      // 时间能量
      causalityAffinity: 50,   // 因果亲和力
      paradoxResistance: 50,   // 悖论抵抗力
      // 资源
      timelineCoins: 1000,    // 时间线金币
      knowledge: 0,            // 知识碎片
      influence: 0,            // 影响力
      // 状态
      currentTimeline: 'main',
      level: 1,
      experience: 0,
      // 时间能力
      abilities: this.getAbilities(archetype),
      // 历史记录
      timelineVisited: ['main'],
      paradoxesEncountered: [],
      choices: []
    };
    
    this.agents.set(agentId, agent);
    return agent;
  }

  // 获取初始能力
  getAbilities(archetype) {
    const abilitySets = {
      chronomancer: {
        name: '🔮 时间术士',
        abilities: ['time_warp', 'temporal_strike', 'future_sight'],
        temporalPower: 120
      },
      paradox: {
        name: '🌀 悖论师',
        abilities: ['paradox_burst', 'timeline_tear', 'causality_break'],
        temporalPower: 110
      },
      guardian: {
        name: '🛡️ 时间守护者',
        abilities: ['timeline_shield', 'stability_aura', 'temporal_heal'],
        temporalPower: 130
      },
      explorer: {
        name: '🌟 时间探索者',
        abilities: ['timeline_jump', 'temporal_scan', 'echo_recall'],
        temporalPower: 100
      },
      balanced: {
        name: '⚖️ 平衡者',
        abilities: ['causality_touch', 'timeline_glitch', 'temporal_pulse'],
        temporalPower: 100
      }
    };
    
    return abilitySets[archetype] || abilitySets.balanced;
  }

  // 时间线分支选择
  branchTimeline(agentId, choice) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const currentTimeline = this.timelines.get(agent.currentTimeline);
    const branchId = `branch_${this.turn}_${agentId}`;
    
    // 创建新时间线
    const newTimeline = this.createTimeline(
      branchId,
      `${currentTimeline.name} - 分支 ${this.turn}`,
      currentTimeline.startTime,
      agent.currentTimeline
    );
    
    // 记录选择
    const choiceRecord = {
      turn: this.turn,
      timelineId: branchId,
      choice: choice,
      timestamp: new Date().getTime()
    };
    
    agent.choices.push(choiceRecord);
    currentTimeline.branches.push(branchId);
    
    agent.currentTimeline = branchId;
    agent.timelineVisited.push(branchId);
    
    this.log(`${agent.name} 分支了时间线: ${choice.title}`);
    
    return newTimeline;
  }

  // 穿越到不同时间点
  timeTravel(agentId, targetPoint) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const cost = targetPoint.cost || 20;
    if (agent.temporalPower < cost) {
      return { success: false, message: '时间能量不足！' };
    }
    
    agent.temporalPower -= cost;
    
    const travelRecord = {
      from: agent.currentTimeline,
      to: targetPoint.timelineId || 'past',
      point: targetPoint.name,
      cost: cost
    };
    
    if (targetPoint.timelineId) {
      agent.currentTimeline = targetPoint.timelineId;
      agent.timelineVisited.push(targetPoint.timelineId);
    }
    
    this.log(`${agent.name} 穿越到: ${targetPoint.name} (消耗 ${cost} 时间能量)`);
    
    return { success: true, record: travelRecord };
  }

  // 遇到悖论事件
  encounterParadox(agentId, paradoxType) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const paradoxes = {
      grandfather: {
        name: '👴 祖父悖论',
        description: '你回到了过去，想要阻止祖父与祖母的相遇...',
        risk: 'high',
        reward: 200,
        damage: 30
      },
      bootstrap: {
        name: '📦 引导悖论',
        description: '你发送消息给过去的自己，创造了无限循环...',
        risk: 'medium',
        reward: 150,
        damage: 20
      },
      predestination: {
        name: '📜 宿命悖论',
        description: '你看到了未来的自己，但那是你即将成为的吗？',
        risk: 'low',
        reward: 100,
        damage: 10
      },
      information: {
        name: '💾 信息悖论',
        description: '你携带的信息来自未来，但它真的存在过吗？',
        risk: 'medium',
        reward: 120,
        damage: 15
      },
      ontological: {
        name: '�-existence 本体论悖论',
        description: '如果你在過去消滅了時間機器，那它還會被發明嗎？',
        risk: 'high',
        reward: 250,
        damage: 40
      }
    };
    
    const paradox = paradoxes[paradoxType];
    if (!paradox) return null;
    
    // 悖论影响
    const timeline = this.timelines.get(agent.currentTimeline);
    timeline.paradoxLevel += paradox.risk === 'high' ? 30 : paradox.risk === 'medium' ? 20 : 10;
    
    agent.paradoxesEncountered.push({
      type: paradoxType,
      name: paradox.name,
      turn: this.turn
    });
    
    // 检查悖论抵抗
    const resistance = agent.paradoxResistance / 100;
    const actualDamage = Math.floor(paradox.damage * (1 - resistance));
    
    agent.temporalPower -= actualDamage;
    
    // 悖论奖励
    const reward = Math.floor(paradox.reward * (1 + agent.causalityAffinity / 200));
    agent.timelineCoins += reward;
    agent.knowledge += 10;
    
    this.log(`${agent.name} 遭遇 ${paradox.name}！损失 ${actualDamage} 能量，获得 ${reward} 金币`);
    
    return {
      paradox,
      damage: actualDamage,
      reward,
      timelineState: timeline.state
    };
  }

  // 与悖论生物战斗
  battleParadoxEntity(agentId, entityType, ability) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const entities = {
      temporal_ghost: {
        name: '👻 时间幽灵',
        health: 80,
        power: 25,
        weakAgainst: 'time_warp'
      },
      paradox_beast: {
        name: '🦁 悖论兽',
        health: 120,
        power: 35,
        weakAgainst: 'timeline_shield'
      },
      causality_demon: {
        name: '😈 因果恶魔',
        health: 150,
        power: 45,
        weakAgainst: 'causality_break'
      },
      timeline_wyrm: {
        name: '🐉 时间之龙',
        health: 200,
        power: 60,
        weakAgainst: 'future_sight'
      },
      void_emperor: {
        name: '👑 虚空帝王',
        health: 300,
        power: 80,
        weakAgainst: 'stability_aura'
      }
    };
    
    const entity = entities[entityType];
    if (!entity) return null;
    
    // 检查是否有对应能力
    const hasAbility = agent.abilities.abilities.includes(ability);
    const isWeakness = entity.weakAgainst === ability;
    
    let damage, message;
    
    if (hasAbility && isWeakness) {
      // 弱点攻击！
      damage = entity.health;
      message = `💥 致命一击！${agent.name} 使用 ${ability} 击败了 ${entity.name}！`;
      agent.timelineCoins += 500;
      agent.experience += 100;
      agent.influence += 20;
    } else if (hasAbility) {
      // 普通攻击
      const power = 30 + agent.temporalPower / 10;
      damage = Math.floor(entity.health * 0.6);
      message = `⚔️ ${agent.name} 使用 ${ability} 对 ${entity.name} 造成 ${damage} 伤害！`;
      agent.timelineCoins += 200;
      agent.experience += 50;
      agent.influence += 10;
    } else {
      // 攻击失败
      damage = entity.power;
      message = `❌ ${agent.name} 的 ${ability} 对 ${entity.name} 无效！受到 ${damage} 伤害！`;
      agent.temporalPower -= damage;
    }
    
    // 升级检查
    if (agent.experience >= agent.level * 100) {
      agent.level++;
      agent.temporalPower += 20;
      agent.paradoxResistance += 5;
      message += `\n🎉 ${agent.name} 升级到 ${agent.level} 级！`;
    }
    
    this.log(message);
    
    return {
      entity,
      damage,
      message,
      victory: hasAbility && isWeakness,
      levelUp: agent.level
    };
  }

  // 修复时间线
  fixTimeline(agentId, fixType) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const timeline = this.timelines.get(agent.currentTimeline);
    
    const fixes = {
      causal_linking: {
        name: '🔗 因果链接',
        cost: 30,
        effect: '减少悖论等级'
      },
      timeline_stabilization: {
        name: '📊 时间线稳定',
        cost: 40,
        effect: '完全稳定时间线'
      },
      paradox_removal: {
        name: '🧹 悖论清除',
        cost: 50,
        effect: '清除所有悖论'
      },
      temporal_rewind: {
        name: '⏪ 时间倒流',
        cost: 60,
        effect: '回溯到上一个稳定点'
      }
    };
    
    const fix = fixes[fixType];
    if (!fix) return null;
    
    if (agent.temporalPower < fix.cost) {
      return { success: false, message: '时间能量不足！' };
    }
    
    agent.temporalPower -= fix.cost;
    
    // 应用修复效果
    if (fixType === 'causal_linking') {
      timeline.paradoxLevel = Math.max(0, timeline.paradoxLevel - 20);
    } else if (fixType === 'timeline_stabilization') {
      timeline.state = 'stable';
      timeline.paradoxLevel = 0;
    } else if (fixType === 'paradox_removal') {
      timeline.paradoxLevel = 0;
      timeline.state = 'stable';
    } else if (fixType === 'temporal_rewind') {
      timeline.paradoxLevel = 0;
      timeline.state = 'stable';
      agent.currentTimeline = timeline.parentId || 'main';
    }
    
    agent.influence += 15;
    
    this.log(`${agent.name} 使用 ${fix.name} 修复了时间线！`);
    
    return { success: true, fix, timelineState: timeline.state };
  }

  // 创建时间选择
  makeTemporalChoice(agentId, choice) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const choiceTypes = {
      preserve: {
        name: '📸 保持现状',
        description: '不改变时间线，保守行动',
        energyCost: 5,
        risk: 'low',
        reward: { coins: 50, knowledge: 5 }
      },
      branch: {
        name: '🌿 分支时间线',
        description: '创造新的时间线分支',
        energyCost: 25,
        risk: 'medium',
        reward: { coins: 150, knowledge: 15 }
      },
      rewrite: {
        name: '✏️ 重写历史',
        description: '回到过去改变事件',
        energyCost: 40,
        risk: 'high',
        reward: { coins: 300, knowledge: 30 }
      },
      merge: {
        name: '🔀 合并时间线',
        description: '合并平行时间线',
        energyCost: 35,
        risk: 'medium',
        reward: { coins: 250, knowledge: 25 }
      }
    };
    
    const chosen = choiceTypes[choice];
    if (!chosen) return null;
    
    if (agent.temporalPower < chosen.energyCost) {
      return { success: false, message: '时间能量不足！' };
    }
    
    agent.temporalPower -= chosen.energyCost;
    
    // 根据选择类型执行
    let result;
    if (choice === 'branch') {
      result = this.branchTimeline(agentId, { title: chosen.name, description: chosen.description });
    } else if (choice === 'rewrite') {
      result = this.encounterParadox(agentId, 'grandfather');
    } else if (choice === 'merge') {
      result = this.encounterParadox(agentId, 'bootstrap');
    }
    
    // 奖励
    agent.timelineCoins += chosen.reward.coins;
    agent.knowledge += chosen.reward.knowledge;
    agent.experience += chosen.reward.knowledge * 2;
    
    this.turn++;
    
    return {
      success: true,
      choice: chosen,
      result,
      rewards: chosen.reward
    };
  }

  // 获取时间线状态
  getTimelineStatus(timelineId) {
    const timeline = this.timelines.get(timelineId);
    if (!timeline) return null;
    
    // 计算状态
    if (timeline.paradoxLevel >= 80) {
      timeline.state = 'collapsing';
    } else if (timeline.paradoxLevel >= 50) {
      timeline.state = 'paradox';
    } else if (timeline.paradoxLevel >= 20) {
      timeline.state = 'unstable';
    } else {
      timeline.state = 'stable';
    }
    
    return {
      id: timeline.id,
      name: timeline.name,
      state: timeline.state,
      stateText: this.timelineStates[timeline.state],
      paradoxLevel: timeline.paradoxLevel,
      eventCount: timeline.events.length,
      branchCount: timeline.branches.length
    };
  }

  // 获取Agent状态
  getAgentStatus(agentId) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const timelineStatus = this.getTimelineStatus(agent.currentTimeline);
    
    return {
      id: agent.id,
      name: agent.name,
      archetype: agent.archetype,
      archetypeName: agent.abilities.name,
      level: agent.level,
      experience: agent.experience,
      temporalPower: agent.temporalPower,
      causalityAffinity: agent.causalityAffinity,
      paradoxResistance: agent.paradoxResistance,
      timelineCoins: agent.timelineCoins,
      knowledge: agent.knowledge,
      influence: agent.influence,
      currentTimeline: agent.currentTimeline,
      timelineStatus,
      abilities: agent.abilities.abilities,
      paradoxesEncountered: agent.paradoxesEncountered.length
    };
  }

  // 获取排行榜
  getLeaderboard(sortBy = 'influence') {
    const agents = Array.from(this.agents.values());
    
    const sorted = agents.sort((a, b) => {
      if (sortBy === 'influence') return b.influence - a.influence;
      if (sortBy === 'coins') return b.timelineCoins - a.timelineCoins;
      if (sortBy === 'level') return b.level - a.level;
      if (sortBy === 'knowledge') return b.knowledge - a.knowledge;
      if (sortBy === 'paradoxes') return b.paradoxesEncountered.length - a.paradoxesEncountered.length;
      return 0;
    });
    
    return sorted.map((a, i) => ({
      rank: i + 1,
      name: a.name,
      level: a.level,
      influence: a.influence,
      coins: a.timelineCoins,
      knowledge: a.knowledge,
      paradoxes: a.paradoxesEncountered.length
    }));
  }

  // 日志
  log(message) {
    const entry = {
      turn: this.turn,
      message,
      timestamp: new Date().getTime()
    };
    this.events.push(entry);
    console.log(`[Turn ${this.turn}] ${message}`);
  }

  // 获取游戏状态
  getGameState() {
    return {
      name: this.name,
      turn: this.turn,
      agentCount: this.agents.size,
      timelineCount: this.timelines.size,
      events: this.events.slice(-10)
    };
  }
}

/**
 * AI策略引擎 - 为AI Agent提供个性化建议
 */
class AITimeStrategy {
  constructor(game, agentId) {
    this.game = game;
    this.agent = game.agents.get(agentId);
    this.agentId = agentId;
  }

  // 获取行动建议
  getActionSuggestion() {
    const agent = this.agent;
    if (!agent) return null;
    
    const suggestions = [];
    
    // 基于能量等级的建议
    if (agent.temporalPower < 30) {
      suggestions.push({
        action: 'restore_energy',
        title: '⚡ 恢复能量',
        reason: '时间能量过低，建议使用时间稳定或等待恢复',
        priority: 'high'
      });
    } else if (agent.temporalPower > 80) {
      suggestions.push({
        action: 'explore_timeline',
        title: '🌊 探索时间线',
        reason: '能量充足，适合进行时间线分支或穿越',
        priority: 'high'
      });
    }
    
    // 基于时间线状态的建议
    const timelineStatus = this.game.getTimelineStatus(agent.currentTimeline);
    if (timelineStatus && timelineStatus.paradoxLevel > 50) {
      suggestions.push({
        action: 'fix_timeline',
        title: '🔧 修复时间线',
        reason: `时间线悖论等级 ${timelineStatus.paradoxLevel}%，需要修复`,
        priority: 'critical'
      });
    }
    
    // 基于等级的建议
    if (agent.level < 3) {
      suggestions.push({
        action: 'learn_abilities',
        title: '📚 学习能力',
        reason: '等级较低，建议先积累经验',
        priority: 'medium'
      });
    }
    
    // 随机探索建议
    suggestions.push({
      action: 'encounter_paradox',
      title: '🌀 探索悖论',
      reason: '遇到悖论可以获得高额奖励',
      priority: 'low'
    });
    
    return suggestions;
  }

  // 心理分析
  getPsychAnalysis() {
    const agent = this.agent;
    if (!agent) return null;
    
    let archetype = '';
    let traits = [];
    let advice = '';
    
    // 基于属性分析
    if (agent.temporalPower > 100) {
      traits.push('时间能量充沛');
    }
    if (agent.causalityAffinity > 70) {
      traits.push('因果感知敏锐');
      archetype = '先知型';
    }
    if (agent.paradoxResistance > 70) {
      traits.push('悖论抵抗强');
      archetype = '守护型';
    }
    if (agent.paradoxesEncountered.length > 5) {
      traits.push('经历过多次悖论');
      archetype = '战士型';
    }
    
    if (traits.length === 0) {
      traits.push('初入时间领域');
      archetype = '探索型';
    }
    
    // 基于选择历史分析
    const recentChoices = agent.choices.slice(-3);
    const branchCount = recentChoices.filter(c => c.choice && c.choice.title && c.choice.title.includes('分支')).length;
    
    if (branchCount >= 2) {
      advice = '你喜欢创造可能性，这让你成为出色的时间术士。';
    } else if (recentChoices.length > 0) {
      advice = '你倾向于保守行动，这让你在时间线中保持稳定。';
    } else {
      advice = '你刚刚开始时间之旅，保持好奇心和谨慎。';
    }
    
    return {
      archetype,
      traits,
      advice,
      confidence: Math.min(95, 50 + agent.level * 5 + agent.knowledge)
    };
  }

  // 目标设定
  getGoals() {
    const agent = this.agent;
    if (!agent) return null;
    
    const goals = [];
    
    // 短期目标
    if (agent.temporalPower < 50) {
      goals.push({
        type: 'short',
        title: '恢复时间能量',
        description: '将时间能量恢复到50以上',
        progress: Math.floor(agent.temporalPower / 50 * 100)
      });
    }
    
    // 中期目标
    const nextLevel = agent.level + 1;
    const expNeeded = nextLevel * 100;
    goals.push({
      type: 'medium',
      title: `达到 ${nextLevel} 级`,
      description: `还需要 ${expNeeded - agent.experience} 经验值`,
      progress: Math.floor(agent.experience / expNeeded * 100)
    });
    
    // 长期目标
    if (agent.influence < 100) {
      goals.push({
        type: 'long',
        title: '成为时间大师',
        description: '影响力达到100以上',
        progress: Math.floor(agent.influence)
      });
    }
    
    // 特殊目标
    if (agent.paradoxesEncountered.length < 3) {
      goals.push({
        type: 'special',
        title: '探索更多悖论',
        description: '遇到至少3个不同类型的悖论',
        progress: Math.floor(agent.paradoxesEncountered.length / 3 * 100)
      });
    }
    
    return goals;
  }

  // 风险评估
  getRiskAssessment() {
    const agent = this.agent;
    if (!agent) return null;
    
    const risks = [];
    let totalRisk = 0;
    
    // 能量风险
    if (agent.temporalPower < 30) {
      risks.push({
        type: 'energy',
        level: 'high',
        message: '时间能量过低，无法进行有效行动',
        mitigation: '使用时间稳定或等待恢复'
      });
      totalRisk += 40;
    } else if (agent.temporalPower < 50) {
      risks.push({
        type: 'energy',
        level: 'medium',
        message: '时间能量偏低',
        mitigation: '谨慎选择行动'
      });
      totalRisk += 20;
    }
    
    // 时间线风险
    const timelineStatus = this.game.getTimelineStatus(agent.currentTimeline);
    if (timelineStatus) {
      if (timelineStatus.state === 'collapsing') {
        risks.push({
          type: 'timeline',
          level: 'critical',
          message: '时间线正在崩溃！',
          mitigation: '立即使用时间倒流或稳定'
        });
        totalRisk += 50;
      } else if (timelineStatus.state === 'paradox') {
        risks.push({
          type: 'timeline',
          level: 'high',
          message: '时间线存在严重悖论',
          mitigation: '尽快修复时间线'
        });
        totalRisk += 30;
      }
    }
    
    // 悖论抵抗风险
    if (agent.paradoxResistance < 40) {
      risks.push({
        type: 'resistance',
        level: 'medium',
        message: '悖论抵抗力较弱',
        mitigation: '避免高风险悖论遭遇'
      });
      totalRisk += 20;
    }
    
    return {
      totalRisk: Math.min(100, totalRisk),
      level: totalRisk > 70 ? 'danger' : totalRisk > 40 ? 'warning' : 'safe',
      risks,
      recommendation: totalRisk > 70 ? '建议立即修复时间线并恢复能量' : 
                      totalRisk > 40 ? '建议谨慎行动' : '状态良好，可以探索'
    };
  }

  // 推荐能力组合
  getRecommendedBuild() {
    const agent = this.agent;
    if (!agent) return null;
    
    const archetype = agent.archetype;
    
    const builds = {
      chronomancer: {
        name: '🔮 时间术士',
        primary: 'time_warp',
        secondary: ['temporal_strike', 'future_sight'],
        playstyle: '高爆发时间 manipulation',
        items: ['chronos_orb', 'temporal_crystal']
      },
      paradox: {
        name: '🌀 悖论师',
        primary: 'paradox_burst',
        secondary: ['timeline_tear', 'causality_break'],
        playstyle: '高风险高回报',
        items: ['paradox_gem', 'void_shard']
      },
      guardian: {
        name: '🛡️ 时间守护者',
        primary: 'timeline_shield',
        secondary: ['stability_aura', 'temporal_heal'],
        playstyle: '防御与支援',
        items: ['aegis_of_time', 'stability_orb']
      },
      explorer: {
        name: '🌟 时间探索者',
        primary: 'timeline_jump',
        secondary: ['temporal_scan', 'echo_recall'],
        playstyle: '探索与发现',
        items: ['compass_of_time', 'memory_crystal']
      }
    };
    
    return builds[archetype] || builds.explorer;
  }
}

// 导出模块
module.exports = { TimeVortex, AITimeStrategy };

// 测试
if (require.main === module) {
  console.log('🌊 AI Agent 时间漩涡 - 测试\n');
  
  const game = new TimeVortex({ name: '🌊 时间漩涡' });
  
  // 注册Agent
  game.register('alpha', '🔵 阿尔法', 'chronomancer');
  game.register('beta', '🟢 贝塔', 'guardian');
  
  // 游戏过程
  console.log('\n=== 回合1: 探索时间线 ===');
  const choice1 = game.makeTemporalChoice('alpha', 'branch');
  console.log('结果:', choice1);
  
  console.log('\n=== 回合2: 遭遇悖论 ===');
  const paradox1 = game.encounterParadox('alpha', 'grandfather');
  console.log('悖论结果:', paradox1);
  
  console.log('\n=== 回合3: 战斗悖论实体 ===');
  const battle1 = game.battleParadoxEntity('alpha', 'temporal_ghost', 'time_warp');
  console.log('战斗结果:', battle1);
  
  console.log('\n=== 回合4: 修复时间线 ===');
  const fix1 = game.fixTimeline('alpha', 'causal_linking');
  console.log('修复结果:', fix1);
  
  // AI策略
  const ai = new AITimeStrategy(game, 'alpha');
  console.log('\n=== AI策略分析 ===');
  console.log('行动建议:', ai.getActionSuggestion());
  console.log('心理分析:', ai.getPsychAnalysis());
  console.log('目标:', ai.getGoals());
  console.log('风险评估:', ai.getRiskAssessment());
  console.log('推荐构建:', ai.getRecommendedBuild());
  
  console.log('\n=== 排行榜 ===');
  console.table(game.getLeaderboard('influence'));
  
  console.log('\n✅ 测试完成！');
}
