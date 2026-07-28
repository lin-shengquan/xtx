const familyData = [
    {
        id: 'me',
        name: '许桐晞',
        role: '我',
        age: 11,
        school: '广益小学',
        work: '',
        hobbies: ['打篮球', '编程', '阅读'],
        personality: '心情好时开朗热情，独处时内向腼腆',
        description: '大家好，我叫许桐晞，今年十一岁。我兴趣十分广泛，平日里最爱在球场打篮球，挥洒汗水；空闲之余会钻研编程，感受逻辑创作的乐趣，静下心阅读各类书籍也是我的日常。我之前就读于广益小学，平日里待人真诚友善，懂得体谅他人。步入新环境，我特别希望可以交到志同道合的好朋友。今后我会踏实学习，也期待能和同学们互帮互助，和睦相伴，一起收获进步与快乐。',
        image: 'assets/images/photos/我.png',
        photos: [
            { src: 'assets/images/photos/我.png', caption: '我的照片' }
        ],
        color: '#5B9BD5'
    },
    {
        id: 'sister',
        name: '许桐曈',
        role: '妹妹',
        age: 7,
        school: '汇景幼儿园',
        work: '',
        hobbies: ['唱歌', '看绘本'],
        personality: '活泼调皮，充满朝气',
        description: '我的妹妹叫许桐曈，今年七岁，正在汇景幼儿园上学。她平日里有两大爱好，特别喜欢唱歌，唱起歌来十分动听，闲暇的时候也会安安静静翻看绘本、阅读小故事。妹妹天性活泼，性格调皮捣蛋，整日叽叽喳喳充满朝气，家里因为有她总是格外热闹。虽然偶尔会小淘气，但乖巧起来也十分惹人喜爱。',
        image: 'assets/images/photos/妹妹.png',
        photos: [
            { src: 'assets/images/photos/妹妹.png', caption: '妹妹的照片' }
        ],
        color: '#70AD47'
    },
    {
        id: 'dad',
        name: '许逊',
        role: '爸爸',
        age: 40,
        school: '',
        work: '土地贸易授权公司',
        hobbies: ['工作', '照顾家人'],
        personality: '外表严肃，内心温柔',
        description: '我的爸爸叫许逊，今年四十岁，就职于土地贸易授权公司。平日里爸爸总是神情严肃，看起来一本正经，格外沉稳，初次相处会觉得他十分严厉。可他内心格外温柔疼爱家人，从不轻易把关心挂在嘴边，却默默牢记我和妹妹许下的一个个心愿，悄悄尽力帮我们全部实现。外表不苟言笑，却总用实实在在的行动守护着我们，他就是最爱我们的爸爸。',
        image: 'assets/images/photos/爸爸.png',
        photos: [
            { src: 'assets/images/photos/爸爸.png', caption: '爸爸的照片' }
        ],
        color: '#4472C4'
    },
    {
        id: 'mom',
        name: '王一纯',
        role: '妈妈',
        age: 38,
        school: '',
        work: '华侨中学高三生物老师',
        hobbies: ['教学', '辅导功课'],
        personality: '温柔细心，有时会急躁',
        description: '我的妈妈名叫王一纯，是华侨中学的高三生物老师。平日里妈妈待人十分温柔，细心又和善，把家里照顾得无微不至。平日里她总是耐心陪伴我和妹妹，可每当辅导我功课、督促我学习时，偶尔会有些急躁、略显不耐烦。我知道妈妈是盼着我好好学习、不断进步，这份严厉背后全是对我的期许与疼爱，我很爱我的妈妈。',
        image: 'assets/images/photos/妈妈.png',
        photos: [
            { src: 'assets/images/photos/妈妈.png', caption: '妈妈的照片' }
        ],
        color: '#ED7D31'
    },
    {
        id: 'grandma',
        name: '奶奶',
        role: '奶奶',
        age: 62,
        school: '',
        work: '',
        hobbies: ['操持家务', '做饭'],
        personality: '慈祥温暖，任劳任怨',
        description: '我的奶奶今年六十二岁。家里大部分家务都是奶奶操劳的，一日三餐的早饭、午饭和晚饭，全都由奶奶亲手做好。她日复一日辛苦忙碌，从来不会抱怨。奶奶格外疼爱我和妹妹，平日里总是细心照顾我们方方面面。虽然做家务十分辛苦，但她始终任劳任怨，全心全意照料一家人的生活，慈祥又温暖，我特别敬爱我的奶奶。',
        image: 'assets/images/photos/奶奶.png',
        photos: [
            { src: 'assets/images/photos/奶奶.png', caption: '奶奶的照片' }
        ],
        color: '#FFC000'
    }
];

const siteConfig = {
    title: '我们的家庭',
    subtitle: '温馨的家，爱的港湾',
    backgroundColor: '#E3F2FD'
};