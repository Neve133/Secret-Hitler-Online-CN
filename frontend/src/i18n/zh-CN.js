const translations = {
  "JOIN A GAME": "加入游戏", "CREATE A LOBBY": "创建房间", "CREATE LOBBY": "创建房间", JOIN: "加入", "Your Name": "你的名字", Lobby: "房间代码", "CHANGE ICON": "更换头像", "START GAME": "开始游戏", "About this project": "关于原项目", "Issues page.": "原项目问题反馈页。", "YOU ARE:": "你的身份：", LIBERAL: "自由派", FASCIST: "法西斯", HITLER: "希特勒", CHANCELLOR: "总理", PRESIDENT: "总统", CONFIRM: "确认", "NEW!": "新功能！",
  "Announcing: BOTS!": "全新功能：电脑玩家！", "You can now start games with only 1-4 players; extra spots will be filled by bots.": "现在只需1至4名玩家即可开始游戏，空位将由电脑玩家补齐。", "Bots are still in beta, so": "电脑玩家功能仍处于测试阶段，欢迎", "leave feedback on GitHub!": "前往 GitHub 留下反馈！", "(Please be nice, they are trying their best.)": "（请友善交流，它们也在努力发挥！）", "LOBBY CODE: ": "房间代码：", COPY: "复制链接", "Only the VIP can start the game.": "只有房主可以开始游戏。", "LEAVE LOBBY": "离开房间",
  "What is Secret Hitler Online?": "什么是《秘密希特勒 Online》？", "Issues page": "问题反馈页", "EXTRA ICONS:": "更多头像：", "Choose a look, then press confirm.": "选择头像后点击确认。", "PLAYER LOOK": "选择头像",
  "You win if the board fills with liberal policies, or if Hitler is executed.": "自由派政策铺满版图，或希特勒被处决时，自由派获胜。",
  "You lose if the board fills with fascist policies, or if Hitler is elected chancellor after 3 fascist policies are passed.": "法西斯政策铺满版图，或已有3张法西斯政策通过后希特勒当选总理时，自由派失败。",
  "Keep your eyes open and look for suspicious actions. Suss out Hitler, and remember that anyone might be lying!": "留意可疑举动，找出希特勒。记住，任何人都可能在撒谎！",
  "You win if Hitler is successfully elected chancellor once 3 fascist policies are on the board, or if the board fills with fascist policies.": "已有3张法西斯政策通过后，希特勒当选总理，或法西斯政策铺满版图时，法西斯获胜。",
  "You lose if the board fills with liberal policies or if Hitler is executed.": "自由派政策铺满版图，或希特勒被处决时，法西斯失败。",
  "Keep suspicion off of Hitler and look for ways to throw confusion into the game.": "替希特勒掩护，并设法扰乱局势。",
  "You win if you are successfully elected chancellor once 3 fascist policies are on the board, or if the board fills with fascist policies.": "已有3张法西斯政策通过后你当选总理，或法西斯政策铺满版图时，你获胜。",
  "You lose if the board fills with liberal policies or if you are executed.": "自由派政策铺满版图，或你被处决时，你失败。", "Try to gain trust and rely on the other fascists to open opportunities for you.": "争取他人信任，并与其他法西斯成员配合创造机会。",
  OKAY: "确定", "YOU HAVE BEEN EXECUTED": "你已被处决", "Executed players may not speak, vote, or run for office. You should not reveal your identity to the group.": "被处决的玩家不能发言、投票或担任公职。请勿向其他人透露你的身份。",
  "EXECUTION RESULTS": "处决结果", "RETURN TO LOBBY": "返回房间", "CHANCELLOR NOMINATION": "提名总理", VOTING: "投票", "LEGISLATIVE SESSION": "立法阶段", "LEGISLATIVE VETO": "否决法案",
  "PRESIDENTIAL POWER": "总统权力", "SPECIAL ELECTION": "特别选举", "INVESTIGATION RESULTS": "调查结果", "NOMINATION": "提名总理", "INVESTIGATE LOYALTY": "调查阵营", EXECUTION: "处决", PEEK: "查看政策",
  DISCARD: "弃牌", ENACT: "通过", VETO: "请求否决", ACCEPT: "同意", REJECT: "拒绝", "Accept the veto?": "是否同意否决？", "POLICY ENACTED": "政策已通过", "LEGISLATURE FAILED": "立法失败",
  "Nominate a player to become the next Chancellor.": "提名一位玩家担任下一任总理。", "Fascists will win if Hitler is nominated and voted in as Chancellor!": "如果希特勒被提名并当选总理，法西斯将获胜！",
  "Choose a player and investigate their party alignment. You'll learn if the player is a member of the Fascist or Liberal party, but not their specific role (e.g., Hitler).": "选择一位玩家调查其阵营。你会知道对方属于自由派还是法西斯，但不会得知具体身份（例如希特勒）。",
  "Players that have been investigated once cannot be investigated again.": "同一位玩家只能被调查一次。", "(Remember that you can lie about the player's party alignment!)": "（记住，你也可以谎报对方的阵营！）",
  "Choose any player to become the next president. Once their term is finished, the order continues as normal.": "选择任意一位玩家担任下一任总统。其任期结束后，轮次顺序恢复正常。",
  "Choose a player to execute. That player can no longer speak, vote, or run for office.": "选择一位玩家处决。被处决者不能再发言、投票或担任公职。", "The game ends and Liberals win if Hitler is executed.": "若希特勒被处决，游戏立即结束，自由派获胜。",
  "Choose a policy to discard. The remaining policies are given to the chancellor.": "选择一张政策弃掉，其余政策交给总理。", "Choose a policy to enact. The remaining policy will be discarded.": "选择一张政策通过，另一张将被弃掉。",
  "Veto power is unlocked when there are 5 fascist policies.": "已有5张法西斯政策通过后，将解锁否决权。", "Veto power unlocked: If you choose to veto and the president agrees to the veto, the agenda will be discarded.": "否决权已解锁：你可以请求否决法案；若总统同意，所有政策牌都会弃掉。",
  "The chancellor has requested to veto the agenda.": "总理请求否决本次法案。", "If the veto is accepted, the top policy on the draw pile will be automatically enacted.": "若否决通过，将自动通过抽牌堆顶的一张政策。", "If the veto is accepted, the remaining policies will be discarded and the election tracker will advance by 1.": "若否决通过，剩余政策将被弃掉，选举计数器前进一格。", "Otherwise, the chancellor will be required to enact a policy as normal.": "否则，总理必须照常通过一张政策。",
  "These are the next three policies in the draw deck.": "这是抽牌堆接下来的三张政策。", "Vote on whether you want this government to proceed; The vote passes if over 50% of the votes are yes.": "投票决定是否让本届政府执政；赞成票超过半数即为通过。", "Fascists will win if Hitler is successfully voted in as chancellor!": "如果希特勒当选总理，法西斯将获胜！", "If this vote fails, the next policy in the draw deck will be immediately enacted.": "若投票未通过，将立即自动通过抽牌堆顶的一张政策。",
  "Waiting for president to nominate a chancellor.": "等待总统提名总理。", "Waiting for all players to vote.": "等待所有玩家投票。", "Waiting for the president to choose a policy to discard.": "等待总统弃掉一张政策。", "Waiting for the chancellor to choose a policy to enact.": "等待总理通过一张政策。", "Chancellor has motioned to veto the agenda. Waiting for the president to decide.": "总理已请求否决法案，等待总统决定。", "Peek: President is previewing the next 3 policies.": "查看：总统正在查看接下来的3张政策。", "Special Election: President is choosing the next president.": "特别选举：总统正在选择下一任总统。", "Execution: President is choosing a player to execute.": "处决：总统正在选择处决对象。", "Investigation: President is choosing a player to investigate.": "调查：总统正在选择调查对象。", "Waiting for the president to end their term.": "等待总统结束本轮任期。", "Tallying votes...": "正在统计选票……",
  "Fascists successfully passed six policies!": "法西斯成功通过了六张政策！", "Fascists successfully elected Hitler as chancellor!": "法西斯成功让希特勒当选总理！", "Liberals successfully passed five policies!": "自由派成功通过了五张政策！", "Liberals successfully executed Hitler!": "自由派成功处决了希特勒！",
  "Lost connection to the server: retrying...": "与服务器断开连接，正在重试……", "Disconnected from the lobby.": "已与房间断开连接。", "Could not connect to the server. Try refreshing the page if this happens again.": "无法连接服务器。若问题持续，请刷新页面重试。", "The lobby could not be found.": "找不到该房间。", "The lobby is currently in a game.": "该房间正在进行游戏。", "The lobby is currently full.": "该房间人数已满。", "There was an error connecting to the server. Please try again.": "连接服务器时出错，请重试。", "There was an error contacting the server. Please wait and try again.": "联系服务器时出错，请稍后重试。", "Connecting...": "正在连接……", "Copied!": "已复制！",
  "No icon selected.": "未选择头像。", "Ja! (Yes)": "赞成", "Nein (No)": "反对", "A policy tile being placed on the board.": "一张政策牌被放置到版图上。", "An animated folder revealing a policy tile.": "文件夹展开并展示一张政策牌。", "An animation showing all the cast votes.": "展示所有玩家投票结果的动画。",
  EXECUTED: "已处决", SEARCHED: "已调查", "TERM LIMITED": "本轮不可提名", "A policy in the draw deck.": "抽牌堆中的政策牌。", "A policy in the discard deck.": "弃牌堆中的政策牌。", "Election tracker at position": "选举计数器位置", " out of 3.": "，共3格。", "A stranger in neat office attire with a dark tie.": "穿着整洁西装、系深色领带的陌生人。",
};

function translateText(value) {
  if (translations[value]) return translations[value];
  let match = value.match(/^(.+) has been executed\. They may no longer speak, vote, or run for office\.$/);
  if (match) return `${match[1]} 已被处决，不能再发言、投票或担任公职。`;
  match = value.match(/^There is already a user with the name '(.+)' in the lobby\.$/);
  if (match) return `房间中已存在玩家“${match[1]}”。`;
  match = value.match(/^(.+) has chosen (.+) to be the next president\.\s*The normal presidential order will resume after the next round\.$/);
  if (match) return `${match[1]} 已选择 ${match[2]} 担任下一任总统。\n下一轮结束后将恢复正常的总统轮换顺序。`;
  match = value.match(/^You have been investigated by (.+)\. The president now knows your party affiliation\.$/);
  if (match) return `你已被 ${match[1]} 调查，总统现在知道你的阵营。`;
  match = value.match(/^(.+) has been investigated by (.+)\. The president now knows their party affiliation\.$/);
  if (match) return `${match[1]} 已被 ${match[2]} 调查，总统现在知道其阵营。`;
  match = value.match(/^(\d+) liberal policies have been passed\.$/);
  if (match) return `已通过 ${match[1]} 张自由派政策。`;
  match = value.match(/^(\d+) fascist policies have been passed\.$/);
  if (match) return `已通过 ${match[1]} 张法西斯政策。`;
  match = value.match(/^Election tracker at position (\d+) out of 3\.$/);
  if (match) return `选举计数器位置：${match[1]}/3。`;
  match = value.match(/^The (draw|discard) deck\. \((\d+) policies\)$/);
  if (match) return (match[1] === "draw" ? "抽牌堆" : "弃牌堆") + `（${match[2]} 张政策）`;
  match = value.match(/^Your secret role is (LIBERAL|FASCIST|HITLER)\..*$/);
  if (match) return "身份卡插画：" + translations[match[1]] + "。";
  return value;
}

function translateTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const original = node.nodeValue;
    const key = original?.trim();
    const translated = key && translateText(key);
    if (translated && translated !== key) node.nodeValue = original.replace(key, translated);
  });
  root.querySelectorAll("input,button,img,[title],[aria-label]").forEach((el) => {
    ["placeholder", "title", "aria-label", "alt"].forEach((attr) => {
      const value = el.getAttribute(attr);
      if (value) { const translated = translateText(value); if (translated !== value) el.setAttribute(attr, translated); }
    });
  });
}

export function enableChineseInterface() {
  const root = document.getElementById("root");
  if (!root) return;
  translateTree(root);
  new MutationObserver((records) => records.forEach((record) => {
    if (record.type === "characterData") {
      const original = record.target.nodeValue;
      const key = original?.trim();
      const translated = key && translateText(key);
      if (translated && translated !== key) record.target.nodeValue = original.replace(key, translated);
    } else record.addedNodes.forEach((node) => { if (node.nodeType === Node.ELEMENT_NODE) translateTree(node); });
  })).observe(root, { childList: true, characterData: true, subtree: true });
  document.documentElement.lang = "zh-CN";
}
