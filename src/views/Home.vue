<script setup>
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

// 核心职能卡片点击事件
const router = useRouter();
const viewServiceCenter = (functionName) => {
  router.push({
    path: '/service-center',
    query: { service: functionName }
  });
};

// 轮播图数据
const carouselImages = [
  {
    src: '/img/湖工校级交流.jpg',
    alt: '湖工校际交流'
  },
  {
    src: '/img/学代会.jpg',
    alt: '学代会'
  },
  {
    src: '/img/主席团.jpg',
    alt: '主席团'
  }
];
</script>

<template>
  <div class="home">
    <!-- 轮播图 -->
    <el-carousel :interval="5000" height="400px" indicator-position="outside" arrow="always">
      <el-carousel-item v-for="(item, index) in carouselImages" :key="index">
        <div class="carousel-item">
          <img :src="item.src" :alt="item.alt" class="carousel-image">
        </div>
      </el-carousel-item>
    </el-carousel>
    
    <!-- 简介部分 -->
    <section class="intro">
      <h2 class="section-title">学生会简介</h2>
      <div class="intro-content">
        <p>湖北大学校学生会是在校党委领导下、校团委指导下的学生群众性组织，是学校联系广大学生的桥梁和纽带。学生会以"全心全意为同学服务"为宗旨，致力于维护学生权益，丰富校园文化生活，促进学生全面发展。</p>
        <p>学生会下设多个部门，包括秘书处、公共权益部、公共关系部、文化工作部、学术科技部、宣传部6个部门，各部门协同合作，共同为同学们提供优质的服务和丰富的活动。</p>
        <p>宗旨：服务他人，锻炼自我，努力成才</p>
        <p>口号：有事请找学生会</p>
      </div>
    </section>
    
    <!-- 基本任务 -->
    <section class="tasks">
      <h2 class="section-title">基本任务</h2>
      <div class="tasks-container">
        <div class="task-item">
          <div class="task-number">（一）</div>
          <div class="task-content">
            <h3>遵循和贯彻党的教育方针</h3>
            <p>组织同学开展学习、文体、社会实践、志愿服务、创新创业创优等多种活动，促进同学全面发展</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（二）</div>
          <div class="task-content">
            <h3>维护校规校纪</h3>
            <p>倡导良好的校风、学风，促进同学之间、同学与教职员工之间的团结，协助学校建设良好的教学秩序和学习、生活环境</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（三）</div>
          <div class="task-content">
            <h3>开展自我服务活动</h3>
            <p>组织同学开展有益于成长成才的自我服务活动，协助学校解决同学在学习和生活中遇到的实际问题</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（四）</div>
          <div class="task-content">
            <h3>沟通学校党政与广大同学的联系</h3>
            <p>通过学校各种正常渠道，反映同学的建议、意见和要求，参与涉及学生的学校事务的民主管理，维护同学的正当权益</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（五）</div>
          <div class="task-content">
            <h3>规范学生干部管理</h3>
            <p>规范学生干部的产生和配备，强化学生干部的群众意识、责任意识和奉献意识，以实际行动做广大同学的表率</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（六）</div>
          <div class="task-content">
            <h3>保持与兄弟高校学生会的联系</h3>
            <p>密切保持与各兄弟高校学生会的联系，增进友谊，交流经验，加强合作，切实增强我校学生会的综合实力和影响力</p>
          </div>
        </div>
        <div class="task-item">
          <div class="task-number">（七）</div>
          <div class="task-content">
            <h3>完成上级组织布置的工作任务</h3>
            <p>积极负责地完成上级组织布置的工作任务</p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 组织架构 -->
    <section class="organization">
      <h2 class="section-title">组织架构</h2>
      <div class="org-chart">
        <div class="org-level-1">
          <div class="org-node">主席团</div>
        </div>
        <div class="org-level-2">
          <div class="org-node">秘书处</div>
          <div class="org-node">公共权益部</div>
          <div class="org-node">公共关系部</div>
          <div class="org-node">文化工作部</div>
          <div class="org-node">学术科技部</div>
          <div class="org-node">宣传部</div>
        </div>
      </div>
    </section>
    
    <!-- 部门介绍 -->
    <section class="departments-intro-section">
      <h2 class="section-title">部门介绍</h2>
      <div class="departments-intro">
        <!-- 主席团 -->
        <div class="department-card">
          <h4 class="department-name">主席团</h4>
          <p class="department-description">湖北大学学生会主席团设执行主席一名、轮值主席若干。主席团成员由全校学生代表大会根据《湖北大学学生会章程》选举产生，全面负责学生会工作的具体执行，重大方针的拟定，日常事务的决策和审批以及干部人选的提名。</p>
        </div>
        
        <!-- 秘书处 -->
        <div class="department-card">
          <h4 class="department-name">秘书处</h4>
          <p class="department-description">秘书处是学生会的协调机构、常务机构和人事管理机构，旨在协调各部门之间的关系，实施科学的管理方法，规范内部建设，完善内部机制，培养一支信念坚定、品学兼优、朝气蓬勃、心系同学，具有一定组织能力和工作能力的学生干部队伍。其协助主席团和秘书长统筹学生会工作，负责学生会内部综合协调、人事选拔、监督考核、培优培训、会务管理、工作档案及人事档案管理、物资管理等工作，提高学生会成员的综合实力，实现学生会的可持续发展及人才的优化配置。</p>
        </div>
        
        <!-- 公共权益部 -->
        <div class="department-card">
          <h4 class="department-name">公共权益部</h4>
          <p class="department-description">公共权益部是学生与学校各职能部门之间沟通交流的桥梁，是学生权益的忠实捍卫者。其不断收集同学们对食堂餐饮、教学设施、校园生活等方方面面的意见，认真向学校领导和相关职能部门反映同学们的心声，并及时向同学们反馈，实事求是地为同学们服务。其宗旨是“你们的权益，我们在意；为了你们的权益，我们全心全意”。主要日常工作包括：处理校园内维权问题、组织承办与权益相关的学生活动。</p>
        </div>
        
        <!-- 公共关系部 -->
        <div class="department-card">
          <h4 class="department-name">公共关系部</h4>
          <p class="department-description">公共关系部是加强湖北大学学生会与各大院校、相关社会团体、政府组织以及校外企业交流沟通的纽带，是校学生会促进对外沟通、展示自身形象、增强综合实力和影响力的重要窗口。其通过联系、接待和出访各高校，实现资源共享，搭建与各高校学生会沟通、交流、学习的桥梁，与各高校学生会保持友好关系，树立湖北大学学生会的良好形象；通过与校外企业合作，为湖北大学学生会举办的活动和日常运行工作提供资金保障，为同学们的校外活动和校外生活提供更广阔的平台，以实现内求团结、外求发展的目的；通过组织开展大学生在校期间就业创业一系列品牌活动，提供兼职、实习及创业信息，发挥着连接校外企业与校内学生的桥梁作用，搭建服务于大学生的社会实践平台。</p>
        </div>
        
        <!-- 文化工作部 -->
        <div class="department-card">
          <h4 class="department-name">文化工作部</h4>
          <p class="department-description">文化工作部以“丰富校园文化生活，陶冶高雅艺术情操”为宗旨，通过开展“学子心中的魅力青年教师”评选活动、“园丁杯”足球赛等一系列精品校园文化活动，既丰富了学生的课余生活，增强了大学生的身体素质，也在学校内部营造了良好的文化氛围，为广大同学提供了一个展示自我风采的舞台。</p>
        </div>
        
        <!-- 学术科技部 -->
        <div class="department-card">
          <h4 class="department-name">学术科技部</h4>
          <p class="department-description">学术科技部以“浓郁学术氛围，繁荣学术文化，弘扬学术精神，加强学术交流”为宗旨，先后创办了“一战到底”知识竞赛、“跳蚤市场”、“思睿讲坛”、“大学生科技节”等品牌活动，在为全校师生营造了良好的学习氛围和学术氛围的同时，也为大学生提供了展示自己的平台。</p>
        </div>
        
        <!-- 宣传部 -->
        <div class="department-card">
          <h4 class="department-name">宣传部</h4>
          <p class="department-description">宣传部是湖北大学学生会对外展示形象的重要窗口。主要负责对学生会及其举办的活动进行品牌包装，配合其他部门完成好各类活动的前、中、后期宣传工作；结合校园热点问题，及时传递校园资讯，顺应网络新媒体发展趋势，引领校园文化思潮，为学生表达心声搭建平台。其主要日常工作包括：海报喷绘制作、平面设计、视频剪辑；官方QQ、官方微博、官方微信公众号等新媒体平台的日常运营及维护；开展线上专题策划；摄影、街拍与街头采访；撰写活动现场和校园新闻的新闻稿件及活动总结文案。</p>
        </div>
      </div>
    </section>
    
    <!-- 核心职能卡片 -->
    <section class="core-functions">
      <h2 class="section-title">核心职能</h2>
      <div class="functions-container">
        <el-card class="function-card" shadow="hover">
          <div class="function-icon">🛡️</div>
          <h3>学生权益维护</h3>
          <p>倾听学生诉求，维护学生合法权益，推动校园民主建设，营造和谐校园环境。</p>
          <el-button type="primary" plain size="small" @click="viewServiceCenter('学生权益维护')">了解更多</el-button>
        </el-card>
        
        <el-card class="function-card" shadow="hover">
          <div class="function-icon">🎭</div>
          <h3>校园文化活动</h3>
          <p>组织丰富多彩的校园文化活动，提升学生综合素质，丰富校园文化生活。</p>
          <el-button type="primary" plain size="small" @click="viewServiceCenter('校园文化活动')">了解更多</el-button>
        </el-card>
        
        <el-card class="function-card" shadow="hover">
          <div class="function-icon">📞</div>
          <h3>师生桥梁沟通</h3>
          <p>搭建师生沟通平台，促进师生交流，推动教学相长，构建良好师生关系。</p>
          <el-button type="primary" plain size="small" @click="viewServiceCenter('师生桥梁沟通')">了解更多</el-button>
        </el-card>
        
        <el-card class="function-card" shadow="hover">
          <div class="function-icon">🤲</div>
          <h3>志愿服务组织</h3>
          <p>开展各类志愿服务活动，培养学生社会责任感，服务社会发展需求。</p>
          <el-button type="primary" plain size="small" @click="viewServiceCenter('志愿服务组织')">了解更多</el-button>
        </el-card>
      </div>
    </section>
    
    <!-- 特色亮点 -->
    <section class="highlights">
      <h2 class="section-title">特色亮点</h2>
      <div class="highlights-container">
        <div class="highlight-item">
          <div class="highlight-icon">🏢</div>
          <h3>组织健全</h3>
          <p>完善的部门设置，高效的工作机制</p>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">🎯</div>
          <h3>服务为本</h3>
          <p>全心全意为同学服务的宗旨</p>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">🎉</div>
          <h3>活动丰富</h3>
          <p>多样化的校园文化活动</p>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">🤝</div>
          <h3>团队协作</h3>
          <p>团结友爱，共同成长的团队精神</p>
        </div>
      </div>
    </section>
    
    <!-- 关于我们 -->
    <section class="about-us">
      <h2 class="section-title">关于我们</h2>
      
      <!-- 发展历程 -->
      <div class="history">
        <h3 class="subsection-title">发展历程</h3>
        <div class="history-content">
          <p>湖北大学学生会成立于1948年，其历史可追溯到20世纪初湖北省立教育学院进步青年自发组织的进步社团和组织，而其直接前身为1946年（国立湖北师范学院时期）开始的国立湖北师范学院学生自治会。</p>
          <p>1931年“九一八”事变后，国民党对日采取不抵抗政策，于1935年6月同日本签订了卖国的《何梅协定》，全国掀起了抗日救亡运动的新高潮。尽管国民党当局阻挠、破坏、镇压一二九运动，我院学生始终坚定地站在爱国运动的前列，并在武汉大、中学校中发挥了较好的组织作用，在学校的历史上谱写了抗日救亡、不畏强权的光辉一页。</p>
          <p>1945年，抗日战争取得胜利后，迁到后方的各级机关、学校纷纷迁回。因种种原因，国师没有复员于它的诞生地武昌宝积庵，而是先抵江陵，后至沙市童家花园。当时抗日战争刚刚结束，办学条件极其艰苦。同时碍于交通不便，图书杂志不易购得，名流学者无法延揽，不少教授纷纷辞职。为改善生活，保证学习，国师学生于1946年自发组织成立了学生自治会，1947年2月26日至4月6日，国师学生掀起了一场大规模的抗命请愿斗争，要求归迁武汉，并得到了武大、中华大学、农学院和医学院等高校学生的声援，其声势之大、时间之长，为湖北学运史所罕见。</p>
          <p>1948年5月，国师正式迁往武汉，国师归迁武汉不久，就发生了“八四”事件。7月31日，院方签发空头支票一张，作为学生8月份的伙食费，致使8月1日全院学生断炊。部分学生前往院长王治孚住宅请求合理解决，其竟匿而不见。一学生见蒋介石送给他的照片挂在堂屋正中，气愤之下将其摔碎。事发后，王治孚报告教育部要求解散国师，严惩25 名为首的学生。8月4日，教育部电令解散国师。电令到达，师生群情激昂。8日，国师学生自治会代理主席姚达三召开记者招待会，报告事实真相，散发《为反对教育部无理解散湖北师范学院，抗议无耻栽诬二十五位同学敬告社会人士书》。17日，武汉大学学生自治会在中华大学开会声援国师同学。18日，国师教授会作出严正决议，电请教育部收回解散国师成命。9月4日，教育部任命新院长，变相收回成命。不久，法院亦对王治孚劣迹提起诉讼。至此，“八四”事件取得斗争胜利，国师得以生存。</p>
          <p>国师迁回武汉后（1948年），中共地下党组织加强了对国师学运的领导工作，国师成为汉口的学运中心，中共武汉市委通过与国师学生黎幼岑、杨畅东等的密切联系，取得了“八四”斗争的胜利。“八四”运动以后，通过民主竞选成立的新的学生自治会，杨畅东当选为主席，自此学生自治会成为中国共产党领导下的组织，这标志着湖北大学学生会正式成立。一大批学生在频繁的学运中受到了锻炼，先后加入了党组织并投奔革命工作，为武汉、湖北乃至中南地区的解放事业做出了积极的贡献。</p>
          <p>1949年7月16日，中南军事管制委员会文教接管部接管国师，因当时国师无固定校址，遂停办整理。全部校产移交给继国师续办的湖北省教育学院。国师停办后不久，在老一辈无产阶级革命家、时任湖北省政府主席李先念等人的关心下，在国师基础上筹建的湖北省教育学院成立。中华人民共和国成立后，我院学生自治会改称“学生会”，在新的背景下，中国学生代表大会提出：全国学生会的任务应转向团结各校学生，努力学习科学文化知识，成为满足国家需要的复合型人才。</p>
          <p>1949年至1984年，学生会随着校名的变更先后更名为“湖北省教育学院学生会”、“湖北省教师进修学院学生会”、“湖北师范专科学校学生会”、“武汉师范专科学校学生会”、“武汉师范学院学生会”。其中文化大革命开始后，学生会被迫停止了一些日常工作。直到1976年，特别是党的十一届三中全会以后，学生会的工作走上了健康发展的轨道，开始各部门重建工作。</p>
          <p>1984年1月，湖北省委为统筹安排和发展我省地方高等教育事业，决定将武汉师范学院原由武汉市领导改为由省直接领导和管理。6月15日，省委省政府下发了《关于加速发展和改革我省高等教育的决定》文件，同时上报教育部。8月11日，教育部同意将武汉师范学院改建为湖北大学。1984年9月26日，湖北大学成立大会隆重召开，省长黄知真、省委副书记钱运录共同揭牌。1985年，根据时代发展和学校教育发展需要，我校学生会正式更名为“湖北大学学生会”。</p>
          <p>1985年-2018年，通过多个历史时期的发展，经过几代学生会人的不懈努力，湖北大学学生会在会训“服务他人、锻炼自我、努力成才”的指引下，弘扬“日思日睿、笃志笃行”的校训精神和“自强不息、克难奋进”的习坎精神，明确自身“同学之家、师生之桥、干部之校”的定位，充分发挥学生会组织“自我教育、自我管理、自我服务、自我监督”的工作职能，在多年的发展中，已成为我校体系最完整、机构最健全、影响力最大、代表性最广泛的学生组织，成为了实现学校教育最高目标，提高教学质量的一支重要力量。</p>
          <p>2017年3月3日，共青团中央、教育部、全国学联印发了《学联学生会组织改革方案》，自此全国各级学联学生会组织掀起了改革的浪潮。2018年3月24日，湖北大学召开第十二次学生代表大会，大会认真听取并审议了校学生会主席陶嘉星代表第十一届学生委员会所作的题为《青春拥抱新时代 同心共筑中国梦 为争创双一流大学贡献青春力量》的工作报告，选举产生了新一届学生委员会。此次大会贯彻落实了《学联学生会组织改革方案》的改革要求，为湖北大学学生会组织未来的改革工作指明了方向，将湖北大学学生会组织改革推向纵深。</p>
        </div>
      </div>
      

      

    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* 轮播图样式 */
.carousel-item {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 8px;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

/* 简介部分样式 */
.intro {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
}

.section-title {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #1a5276;
  font-size: 2rem;
}

.intro-content p {
  margin-bottom: 1rem;
  font-size: 1.1rem;
  line-height: 1.8;
}

/* 基本任务样式 */
.tasks {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
}

.tasks-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.task-item {
  display: flex;
  gap: 1rem;
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.3s ease;
}

.task-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.task-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #C42021;
  min-width: 40px;
  display: flex;
  align-items: flex-start;
}

.task-content h3 {
  color: #1a5276;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.task-content p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

/* 特色亮点样式 */
.highlights {
  padding: 2rem 0;
}

.highlights-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.highlight-item {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.highlight-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.highlight-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.highlight-item h3 {
  margin-bottom: 0.5rem;
  color: #1a5276;
}

.highlight-item p {
  color: #666;
}

/* 关于我们样式 */
.about-us {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
}

.subsection-title {
  color: #1a5276;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  text-align: center;
}

/* 发展历程样式 */
.history {
  margin-bottom: 3rem;
}

.history-content {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.history-content p {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.8;
  text-align: justify;
}

/* 部门介绍样式 */
.departments-intro {
  margin-top: 3rem;
}

.department-card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.department-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.department-name {
  color: #1a5276;
  margin-bottom: 0.8rem;
  font-size: 1.3rem;
  border-left: 4px solid #C42021;
  padding-left: 1rem;
}

.department-description {
  color: #666;
  line-height: 1.8;
  margin: 0;
  text-align: justify;
}

/* 组织架构样式 */
.organization {
  text-align: center;
  padding: 2rem 0;
  background-color: #f8f9fa;
  margin: 2rem 0;
  border-radius: 10px;
}

.org-chart {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.org-level-1 {
  display: flex;
  justify-content: center;
  width: 100%;
}

.org-level-2 {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  width: 100%;
  flex-wrap: wrap;
}

.org-node {
  background-color: #C42021;
  color: white;
  padding: 1.2rem 1.5rem;
  border-radius: 8px;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(196, 32, 33, 0.3);
  transition: all 0.3s ease;
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.org-node:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(196, 32, 33, 0.4);
  background-color: #a81b1b;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .org-level-2 {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
  
  .history-content {
    padding: 1rem;
  }
  
  .department-card {
    padding: 1rem;
  }
}
/* 核心职能卡片样式 */
.core-functions {
  padding: 2rem 0;
}

.functions-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.function-card {
  text-align: center;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.function-card:hover {
  transform: translateY(-5px);
}

.function-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.function-card h3 {
  color: #1a5276;
  margin-bottom: 0.5rem;
}

.function-card p {
  color: #666;
  margin-bottom: 1rem;
  height: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>