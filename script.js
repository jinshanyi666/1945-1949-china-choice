// 全局变量
let currentRole = null;
let currentEventIndex = 0;
let audioEnabled = false;
let audioContext = null;

// 角色数据
const roles = [
    {
        id: 1,
        name: "李明远",
        identity: "北大历史系学生",
        details: "蓝布长衫（袖口有墨渍）、手持《大公报》1945.8.16、背包露出《新青年》、戴圆框眼镜，眼神中充满对未来的期待",
        background: "1942年入学北大，曾参加'一二九'运动，抗战期间随校南迁昆明，1945年随校返回北平。在历史系教授的影响下，开始思考中国的未来走向。",
        source: "北京大学档案馆《1945年学生名录》",

    },
    {
        id: 2,
        name: "王秀英",
        identity: "上海纱厂女工",
        details: "褪色蓝衣+围裙、竹篮底露出发霉窝窝头、手上有长期劳作的茧子、怀里抱着一个啼哭的婴儿",
        background: "1928年出生于江苏农村，16岁到上海纱厂做工。丈夫是码头工人，1945年在一次事故中去世，留下她和一个3岁的女儿。生活艰难，但依然对未来抱有希望。",
        source: "《申报》1946.12.25 + 上海市档案馆粮价表",

    },
    {
        id: 3,
        name: "张伯钧",
        identity: "中央大学教授",
        details: "旧西装（左肩补丁）、手持《观察》1947.2.10、钢笔别在胸前口袋、眼镜架在鼻尖上",
        background: "1930年留学德国，学习政治学，1937年回国任中央大学教授。主张'第三条道路'，希望在中国建立一个民主、自由、平等的社会。抗战期间曾为抗日救亡运动奔走呼号。",
        source: "《观察》杂志 + 《中华民国史》第13卷",

    },
    {
        id: 4,
        name: "刘大勇",
        identity: "解放军战士",
        details: "褪色军装（袖标\"35军\"）、步枪刻\"1947.10.15\"、腰间挂着一个旧水壶、脸上有一道战斗留下的疤痕",
        background: "1925年出生于山东农村，1946年加入中国人民解放军。参加过孟良崮战役、淮海战役等重要战役，作战勇敢，多次立功。对共产党的理想信念坚定不移。",
        source: "《1949：上海解放亲历记》",

    },
    {
        id: 5,
        name: "艾格尼丝",
        identity: "《纽约时报》记者",
        details: "英式风衣、老式相机、手持 NYT 1948.11.20、脖子上挂着记者证、头发梳理得整整齐齐",
        background: "1915年出生于美国纽约，1943年作为《纽约时报》记者来到中国。长期报道中国的政治局势和社会状况，对中国人民的苦难和斗争表示同情。与许多中国知识分子和政治人物保持联系。",
        source: "《纽约时报》档案 + 史沫特莱回忆录",

    }
];

// 历史事件数据
const events = [
    {
        id: 1,
        title: "日本投降",
        date: "1945年8月15日",
        historySlice: "1945年8月15日，日本裕仁天皇通过广播发表《终战诏书》，宣布无条件投降。中国人民经过十四年浴血奋战，终于迎来抗日战争的胜利。",
        historySliceSource: "《中国共产党历史》第二卷",
        options: [
            {
                text: "参加庆祝游行，呼吁和平建国",
                source: "《大公报》1945.8.16",
                userPath: "你积极参与了北平的庆祝游行，成为学生运动的活跃分子。",
                historyPath: "1945年8月，北平学生举行大规模游行，呼吁停止内战，实现和平建国。",

            },
            {
                text: "回到家乡，帮助家人重建生活",
                source: "《中国现代史资料汇编》",
                userPath: "你回到了河北农村的家乡，帮助家人恢复生产，远离了政治中心的纷争。",
                historyPath: "抗战胜利后，大量城市居民返回农村，开始战后重建。",

            }
        ],
        audio: "audio/celebration.mp3",
        audioText: "庆祝游行的欢呼声、锣鼓声，人们互相拥抱庆祝胜利。",

    },
    {
        id: 2,
        title: "重庆谈判",
        date: "1945年8月28日",
        historySlice: "1945年8月28日，毛泽东率领中共代表团抵达重庆，与国民党进行和平谈判。这是国共两党在抗战胜利后的首次高层接触。",
        historySliceSource: "中央档案馆《政治协商会议决议案》",
        options: [
            {
                text: "支持谈判，希望实现和平建国",
                source: "《观察》1947.2.10",
                userPath: "你积极宣传和平谈判的意义，成为和平建国的倡导者。",
                historyPath: "重庆谈判期间，全国各界纷纷呼吁和平，希望国共两党能够达成协议。",

            },
            {
                text: "对谈判持怀疑态度，准备应对可能的内战",
                source: "《大公报》1945.8.29",
                userPath: "你预感到谈判难以达成真正的和平，开始为可能的战乱做准备。",
                historyPath: "重庆谈判虽然达成了《双十协定》，但双方在军队整编等核心问题上仍存在严重分歧。",

            }
        ],
        audio: "audio/chongqing.mp3",
        audioText: "茶馆里人们讨论谈判的声音，远处传来汽车喇叭声。",
        backgroundImage: "images/重庆谈判.jpg",

    },
    {
        id: 3,
        title: "学生运动",
        date: "1947年5月20日",
        historySlice: "1947年5月20日，北平、南京、上海等地学生举行大规模游行，要求反饥饿、反内战、反迫害。这一运动迅速蔓延到全国多个城市。",
        historySliceSource: "《中国共产党历史》第二卷",
        options: [
            {
                text: "加入学生游行，参与罢课活动",
                source: "《大公报》1947.5.21",
                userPath: "你积极参与了学生运动，成为游行队伍的组织者之一。",
                historyPath: "1947年5月，全国学生运动达到高潮，约有28%的大学生参与了相关活动。",

            },
            {
                text: "专注学业，认为学生应该以学习为重",
                source: "《观察》1947.6.1",
                userPath: "你选择了专心完成学业，希望用知识为国家的未来做贡献。",
                historyPath: "在学生运动期间，仍有部分学生选择继续学业，避免卷入政治斗争。",

            }
        ],
        audio: "audio/protest.mp3",
        audioText: "学生们高呼口号的声音，警笛声，以及人群奔跑的脚步声。",

    },
    {
        id: 4,
        title: "淮海战役",
        date: "1948年11月6日",
        historySlice: "1948年11月6日，淮海战役正式打响。这是解放战争中规模最大的战役之一，双方投入兵力超过百万。",
        historySliceSource: "《中国共产党历史》第二卷",
        options: [
            {
                text: "支援前线，为解放军运送物资",
                source: "《1949：上海解放亲历记》",
                userPath: "你加入了支前队伍，为解放军运送粮食和弹药，为战役胜利做出了贡献。",
                historyPath: "淮海战役中，约有543万民工支援前线，运送了大量物资。",

            },
            {
                text: "躲避战乱，前往南方亲戚家避难",
                source: "《申报》1948.11.10",
                userPath: "你带着家人离开了战区，前往上海的亲戚家避难，直到战争结束。",
                historyPath: "淮海战役期间，大量平民逃离战区，形成了规模庞大的难民潮。",

            }
        ],
        audio: "audio/battle.mp3",
        audioText: "枪炮声、爆炸声，以及士兵们的喊叫声。",

    },
    {
        id: 5,
        title: "南京解放",
        date: "1949年4月23日",
        historySlice: "1949年4月23日，中国人民解放军解放南京，国民党政权宣告覆灭。这标志着中国新民主主义革命取得了基本胜利。",
        historySliceSource: "《中国共产党历史》第二卷",
        options: [
            {
                text: "留在南京，迎接解放军进城",
                source: "《大公报》1949.4.24",
                userPath: "你留在了南京，见证了解放军进城的历史性时刻，成为新时代的建设者。",
                historyPath: "1949年4月24日，南京市民夹道欢迎解放军进城，城市秩序很快恢复。",

            },
            {
                text: "跟随国民党政府，前往台湾",
                source: "《纽约时报》1949.4.25",
                userPath: "你选择了跟随国民党政府前往台湾，开始了在异乡的新生活。",
                historyPath: "南京解放后，约有200万国民党军政人员及其家属前往台湾。",

            }
        ],
        audio: "audio/liberation.mp3",
        audioText: "军号声、欢呼声，人们庆祝解放的锣鼓声。",

    }
];

// 初始化函数
document.addEventListener('DOMContentLoaded', function() {
    initRoleSelection();
    initAudioControls();
    initSourceModal();
    initBackButton();
});

// 初始化返回按钮
function initBackButton() {
    const backButton = document.getElementById('back-to-roles');
    backButton.addEventListener('click', () => {
        // 显示角色选择界面，隐藏历史事件界面
        document.getElementById('role-selection').classList.add('active');
        document.getElementById('history-events').classList.remove('active');
    });
}

// 初始化角色选择界面
function initRoleSelection() {
    const rolesContainer = document.querySelector('.roles-container');
    
    roles.forEach(role => {
        const roleCard = document.createElement('div');
        roleCard.className = 'role-card';
        roleCard.dataset.roleId = role.id;
        
        // 为角色生成个性化头像
        const avatarColor = getRoleAvatarColor(role.id);
        const initials = role.name.split('').map(char => char === ' ' ? '' : char).join('').substring(0, 2);
        
        // 根据角色身份添加特征性图标
        let roleIcon = '';
        switch(role.identity) {
            case '北大历史系学生':
                roleIcon = '📚';
                break;
            case '上海纱厂女工':
                roleIcon = '👷‍♀️';
                break;
            case '中央大学教授':
                roleIcon = '👨‍🏫';
                break;
            case '解放军战士':
                roleIcon = '🪖';
                break;
            case '《纽约时报》记者':
                roleIcon = '📝';
                break;
            default:
                roleIcon = '';
        }
        
        roleCard.innerHTML = `
            <div class="role-avatar" style="background-color: ${avatarColor}; display: flex; align-items: center; justify-content: center; font-size: 40px; font-weight: bold; color: white; box-shadow: 0 4px 8px rgba(0,0,0,0.2); border: 3px solid ${adjustColor(avatarColor, 20)}; border-radius: 50%; width: 120px; height: 120px; margin: 0 auto 15px;">
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <span style="font-size: 30px;">${initials}</span>
                    <span style="font-size: 24px; margin-top: 5px;">${roleIcon}</span>
                </div>
            </div>
            <h3 class="role-name">${role.name}</h3>
            <p class="role-identity">${role.identity}</p>
            <div class="role-background">${role.background}</div>
            <div class="role-details">${role.details}</div>
            <div class="role-source">依据：${role.source}</div>`;
        
        roleCard.addEventListener('click', () => selectRole(role));
        rolesContainer.appendChild(roleCard);
    });
}

// 根据角色ID获取头像颜色
function getRoleAvatarColor(roleId) {
    const colors = [
        '#1F3A5F', // 蓝色 - 李明远
        '#3A2A1D', // 棕色 - 王秀英
        '#8B4513', // 深棕色 - 张伯钧
        '#DC143C', // 红色 - 刘大勇
        '#4682B4'  // 钢蓝色 - 艾格尼丝
    ];
    return colors[(roleId - 1) % colors.length];
}

// 调整颜色亮度的工具函数
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// 角色选择
function selectRole(role) {
    currentRole = role;
    
    // 隐藏角色选择界面，显示历史事件界面
    document.getElementById('role-selection').classList.remove('active');
    document.getElementById('history-events').classList.add('active');
    
    // 初始化时间线和当前事件
    initTimeline();
    showCurrentEvent();
}

// 初始化时间线
function initTimeline() {
    const timeline = document.querySelector('.timeline');
    
    events.forEach((event, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${event.date}</div>
                <div class="timeline-title">${event.title}</div>
            </div>
        `;
        
        timelineItem.addEventListener('click', () => {
            currentEventIndex = index;
            showCurrentEvent();
        });
        
        timeline.appendChild(timelineItem);
    });
}

// 显示当前事件
function showCurrentEvent() {
    const event = events[currentEventIndex];
    
    document.getElementById('event-title').textContent = event.title;
    document.getElementById('event-date').textContent = event.date;
    document.getElementById('history-slice-text').textContent = event.historySlice;
    
    // 应用背景图片
    const currentEventElement = document.querySelector('.current-event');
    const optionsContainer = document.querySelector('.options-container');
    
    // 重置所有元素的背景图片
    currentEventElement.style.backgroundImage = 'none';
    currentEventElement.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
    
    // 清空并重新生成选项
    optionsContainer.innerHTML = '';
    
    event.options.forEach((option, index) => {
        const optionCard = document.createElement('div');
        optionCard.className = 'option-card';
        
        optionCard.innerHTML = `
            <div class="option-text">${String.fromCharCode(65 + index)}. ${option.text}</div>
            <div class="option-source" onclick="showSource('${option.source}')">（依据：${option.source}）</div>
        `;
        
        optionCard.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(optionCard);
    });
    
    // 只对重庆谈判事件，在event-container上显示固定背景图片
    const eventContainer = document.querySelector('.event-container');
    if (event.title === '重庆谈判') {
        // 设置固定背景，移除黄色背景，确保图片清晰
        eventContainer.style.background = `url('images/重庆谈判.jpg') center/cover no-repeat fixed`;
        eventContainer.style.backgroundColor = 'transparent'; // 移除黄色背景
        eventContainer.style.backgroundBlendMode = 'normal';
        eventContainer.style.backdropFilter = 'none'; // 移除模糊滤镜
        eventContainer.style.border = 'none'; // 移除边框干扰
        // 确保文本清晰可见
        eventContainer.style.color = 'white';
        eventContainer.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.8)';
        
        // 恢复optionsContainer的默认样式
        optionsContainer.style.background = '';
        optionsContainer.style.opacity = '';
        optionsContainer.style.backdropFilter = '';
        optionsContainer.style.backgroundBlendMode = '';
        optionsContainer.style.border = '';
        optionsContainer.style.boxShadow = '';
    } else {
        // 恢复eventContainer的默认背景样式
        eventContainer.style.background = '';
        eventContainer.style.backgroundColor = '';
        eventContainer.style.backgroundBlendMode = '';
        eventContainer.style.backdropFilter = '';
        eventContainer.style.border = '';
        eventContainer.style.color = '';
        eventContainer.style.textShadow = '';
        
        // 恢复optionsContainer的默认样式
        optionsContainer.style.background = '';
        optionsContainer.style.opacity = '';
        optionsContainer.style.backdropFilter = '';
        optionsContainer.style.backgroundBlendMode = '';
        optionsContainer.style.border = '';
        optionsContainer.style.boxShadow = '';
    }
    
    // 添加历史依据
    const historySlice = document.querySelector('.history-slice');
    let sourceElement = historySlice.querySelector('.source');
    if (!sourceElement) {
        sourceElement = document.createElement('p');
        sourceElement.className = 'source';
        sourceElement.style.cssText = 'font-size: 0.8rem; color: #666; font-style: italic; margin-top: 10px; cursor: pointer; text-decoration: underline;';
        historySlice.appendChild(sourceElement);
    }
    sourceElement.textContent = `（依据：${event.historySliceSource}）`;
    sourceElement.onclick = () => showSource(event.historySliceSource);

    
    // 播放事件音效
    if (audioEnabled && event.audio) {
        playAudio(event.audio);
    }
    
    // 滚动到当前事件区域
    currentEventElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 选择选项
function selectOption(option) {
    // 显示结果面板
    document.getElementById('user-path').textContent = option.userPath;
    document.getElementById('history-path').textContent = option.historyPath;
    
    const resultPanel = document.getElementById('result-panel');
    resultPanel.classList.add('active');
    
    // 3秒后自动关闭结果面板
    setTimeout(() => {
        resultPanel.classList.remove('active');
        
        // 进入下一个事件
        currentEventIndex++;
        if (currentEventIndex < events.length) {
            showCurrentEvent();
        } else {
            // 所有事件完成，显示升华内容
            const resultPanel = document.getElementById('result-panel');
            const userPath = document.getElementById('user-path');
            const historyPath = document.getElementById('history-path');
            
            // 更新结果面板内容为升华内容
            userPath.textContent = '通过不同角色的视角，你见证了1945-1949年中国历史的关键节点。';
            historyPath.innerHTML = `
                <p>在这段波澜壮阔的历史进程中，无数普通人的选择汇聚成了历史的洪流。无论是学生、工人、教授还是战士，每个人都在自己的位置上做出了影响历史的选择。</p>
                <p>1949年10月1日，中华人民共和国成立，标志着中国人民从此站起来了。这是无数先辈用鲜血和汗水换来的胜利，也是中国历史发展的必然选择。</p>
                <p>历史是最好的教科书，通过这次体验，希望你能更深刻地理解：个人的命运始终与国家和民族的命运紧密相连，而正确的选择往往源于对时代潮流的深刻把握。</p>
                <p>让我们铭记历史，珍惜现在，开创未来！</p>
            `;
            
            // 重新显示结果面板
            resultPanel.classList.add('active');
            
            // 滚动到结果面板
            resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 5000);
}

// 初始化音效控制
function initAudioControls() {
    const audioToggle = document.getElementById('audio-toggle');
    const audioTextBtn = document.getElementById('audio-text');
    
    audioToggle.addEventListener('change', function() {
        audioEnabled = this.checked;
        if (audioEnabled && !audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    });
    
    audioTextBtn.addEventListener('click', function() {
        if (currentEventIndex < events.length) {
            const event = events[currentEventIndex];
            alert(`当前事件音效描述：${event.audioText}`);
        }
    });
}

// 播放音效
function playAudio(audioUrl) {
    if (!audioContext) return;
    
    // 检查音频文件是否存在
    fetch(audioUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('音频文件不存在');
            }
            return response.arrayBuffer();
        })
        .then(buffer => audioContext.decodeAudioData(buffer))
        .then(audioBuffer => {
            const source = audioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContext.destination);
            source.start(0);
        })
        .catch(error => {
            console.log('音频文件不可用:', error.message);
            // 不显示错误，保持用户体验流畅
        });
}

// 初始化史料模态框
function initSourceModal() {
    const modal = document.getElementById('source-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('active');
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// 显示史料来源
function showSource(source) {
    const modal = document.getElementById('source-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    modalTitle.textContent = `史料来源：${source}`;
    modalDescription.textContent = '可查阅相关文献获取更多信息。';
    
    modal.classList.add('active');
}

// 关闭结果面板
document.getElementById('close-result').addEventListener('click', function() {
    document.getElementById('result-panel').classList.remove('active');
});

// 响应式处理
window.addEventListener('resize', function() {
    // 重新初始化时间线，确保布局正确
    const timeline = document.querySelector('.timeline');
    timeline.innerHTML = '';
    initTimeline();
});