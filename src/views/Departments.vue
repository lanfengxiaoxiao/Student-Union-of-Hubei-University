<script setup>
import { ref, computed } from 'vue';

// 部门数据
const departments = [
  {
    id: 0,
    name: "主席团",
    icon: "👑",
    description: "湖北大学学生会主席团设执行主席一名、轮值主席若干。主席团成员由全校学生代表大会根据《湖北大学学生会章程》选举产生，全面负责学生会工作的具体执行，重大方针的拟定，日常事务的决策和审批以及干部人选的提名。",
    detailedDescription: "湖北大学学生会主席团设执行主席一名、轮值主席若干。主席团成员由全校学生代表大会根据《湖北大学学生会章程》选举产生，全面负责学生会工作的具体执行，重大方针的拟定，日常事务的决策和审批以及干部人选的提名。",
    responsibilities: [
      "全面负责学生会工作的具体执行",
      "拟定学生会重大方针",
      "决策和审批日常事务",
      "提名干部人选"
    ],
    members: [
      { name: "彭彦彤", avatar: "/img/portrait/2025/彭彦彤.jpg", year: "2024-2025" },
      { name: "陈玫瑄", avatar: "https://via.placeholder.com/100", year: "2024-2025" },
      { name: "杨琳", avatar: "https://via.placeholder.com/100", year: "2024-2025" },
      { name: "易籼明", avatar: "https://via.placeholder.com/100", year: "2024-2025" },
      { name: "罗震远", avatar: "https://via.placeholder.com/100", year: "2024-2025" }
    ]
  },
  {
    id: 1,
    name: "秘书处",
    icon: "📋",
    description: "秘书处是学生会的协调机构、常务机构和人事管理机构，旨在协调各部门之间的关系，实施科学的管理方法，规范内部建设，完善内部机制，培养一支信念坚定、品学兼优、朝气蓬勃、心系同学，具有一定组织能力和工作能力的学生干部队伍。",
    detailedDescription: "秘书处协助主席团和秘书长统筹学生会工作，负责学生会内部综合协调、人事选拔、监督考核、培优培训、会务管理、工作档案及人事档案管理、物资管理等工作，提高学生会成员的综合实力，实现学生会的可持续发展及人才的优化配置。",
    responsibilities: [
      "协调各部门之间的关系",
      "实施科学的管理方法，规范内部建设",
      "完善内部机制，培养学生干部队伍",
      "负责学生会内部综合协调、人事选拔、监督考核等工作"
    ],
    members: [
      { name: "郑十", avatar: "https://via.placeholder.com/100", year: "2021-2022" },
      { name: "王十一", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "李十二", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "赵十三", avatar: "https://via.placeholder.com/100", year: "2023-2024" },
      { name: "钱十四", avatar: "https://via.placeholder.com/100", year: "2023-2024" }
    ]
  },
  {
    id: 2,
    name: "公共权益部",
    icon: "🛡️",
    description: "公共权益部是学生与学校各职能部门之间沟通交流的桥梁，是学生权益的忠实捍卫者。",
    detailedDescription: "公共权益部不断收集同学们对食堂餐饮、教学设施、校园生活等方方面面的意见，认真向学校领导和相关职能部门反映同学们的心声，并及时向同学们反馈，实事求是地为同学们服务。其宗旨是\"你们的权益，我们在意；为了你们的权益，我们全心全意\"。主要日常工作包括：处理校园内维权问题、组织承办与权益相关的学生活动。",
    responsibilities: [
      "收集和反映学生权益问题",
      "组织权益知识宣传活动",
      "与学校各部门沟通协调解决问题",
      "建立和维护学生维权平台"
    ],
    members: [
      { name: "孙七", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "周八", avatar: "https://via.placeholder.com/100", year: "2023-2024" },
      { name: "吴九", avatar: "https://via.placeholder.com/100", year: "2023-2024" }
    ]
  },
  {
    id: 3,
    name: "公共关系部",
    icon: "🤝",
    description: "公共关系部是加强湖北大学学生会与各大院校、相关社会团体、政府组织以及校外企业交流沟通的纽带。",
    detailedDescription: "公共关系部是校学生会促进对外沟通、展示自身形象、增强综合实力和影响力的重要窗口。其通过联系、接待和出访各高校，实现资源共享，搭建与各高校学生会沟通、交流、学习的桥梁，与各高校学生会保持友好关系，树立湖北大学学生会的良好形象；通过与校外企业合作，为湖北大学学生会举办的活动和日常运行工作提供资金保障，为同学们的校外活动和校外生活提供更广阔的平台，以实现内求团结、外求发展的目的；通过组织开展大学生在校期间就业创业一系列品牌活动，提供兼职、实习及创业信息，发挥着连接校外企业与校内学生的桥梁作用，搭建服务于大学生的社会实践平台。",
    responsibilities: [
      "与各大院校、相关社会团体、政府组织以及校外企业交流沟通",
      "联系、接待和出访各高校，实现资源共享",
      "与校外企业合作，为学生会活动筹集资金",
      "组织开展大学生就业创业品牌活动"
    ],
    members: [
      { name: "张三", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "李四", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "王五", avatar: "https://via.placeholder.com/100", year: "2023-2024" },
      { name: "赵六", avatar: "https://via.placeholder.com/100", year: "2023-2024" }
    ]
  },
  {
    id: 4,
    name: "文化工作部",
    icon: "🎭",
    description: "文化工作部以'丰富校园文化生活，陶冶高雅艺术情操'为宗旨。",
    detailedDescription: "文化工作部通过开展'学子心中的魅力青年教师'评选活动、'园丁杯'足球赛等一系列精品校园文化活动，既丰富了学生的课余生活，增强了大学生的身体素质，也在学校内部营造了良好的文化氛围，为广大同学提供了一个展示自我风采的舞台。",
    responsibilities: [
      "开展'学子心中的魅力青年教师'评选活动",
      "组织'园丁杯'足球赛等体育活动",
      "丰富学生的课余生活，增强大学生的身体素质",
      "营造良好的校园文化氛围"
    ],
    members: [
      { name: "孙十五", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "周十六", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "吴十七", avatar: "https://via.placeholder.com/100", year: "2023-2024" },
      { name: "郑十八", avatar: "https://via.placeholder.com/100", year: "2023-2024" }
    ]
  },
  {
    id: 5,
    name: "学术科技部",
    icon: "🔬",
    description: "学术科技部以'浓郁学术氛围，繁荣学术文化，弘扬学术精神，加强学术交流'为宗旨。",
    detailedDescription: "学术科技部先后创办了'一战到底'知识竞赛、'跳蚤市场'、'思睿讲坛'、'大学生科技节'等品牌活动，在为全校师生营造了良好的学习氛围和学术氛围的同时，也为大学生提供了展示自己的平台。",
    responsibilities: [
      "创办'一战到底'知识竞赛等品牌活动",
      "组织'跳蚤市场'、'思睿讲坛'等活动",
      "举办'大学生科技节'",
      "营造良好的学习氛围和学术氛围"
    ],
    members: [
      { name: "张芸", avatar: "/img/portrait/2025/张芸.jpg", year: "2024-2025" },
      { name: "艾文婧", avatar: "/img/portrait/2025/艾文婧.jpg", year: "2024-2025" },
      { name: "彭昕悦", avatar: "/img/portrait/2025/彭昕悦.jpg", year: "2024-2025" },
      { name: "白睿涵", avatar: "/img/portrait/2025/白睿涵.jpg", year: "2024-2025" },
      { name: "熊瑞祺", avatar: "/img/portrait/2025/熊瑞祺.jpg", year: "2024-2025" }
    ]
  },
  {
    id: 6,
    name: "宣传部",
    icon: "🎨",
    description: "宣传部是湖北大学学生会对外展示形象的重要窗口。",
    detailedDescription: "宣传部主要负责对学生会及其举办的活动进行品牌包装，配合其他部门完成好各类活动的前、中、后期宣传工作；结合校园热点问题，及时传递校园资讯，顺应网络新媒体发展趋势，引领校园文化思潮，为学生表达心声搭建平台。其主要日常工作包括：海报喷绘制作、平面设计、视频剪辑；官方QQ、官方微博、官方微信公众号等新媒体平台的日常运营及维护；开展线上专题策划；摄影、街拍与街头采访；撰写活动现场和校园新闻的新闻稿件及活动总结文案。",
    responsibilities: [
      "对学生会及其举办的活动进行品牌包装",
      "配合其他部门完成各类活动的宣传工作",
      "运营官方QQ、官方微博、官方微信公众号等新媒体平台",
      "制作宣传物料，撰写新闻稿件及活动总结文案"
    ],
    members: [
      { name: "钱二十二", avatar: "https://via.placeholder.com/100", year: "2021-2022" },
      { name: "孙二十三", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "周二十四", avatar: "https://via.placeholder.com/100", year: "2022-2023" },
      { name: "吴二十五", avatar: "https://via.placeholder.com/100", year: "2023-2024" },
      { name: "郑二十六", avatar: "https://via.placeholder.com/100", year: "2023-2024" }
    ]
  }
];

// 获取所有届数
const years = computed(() => {
  const yearSet = new Set();
  departments.forEach(dept => {
    dept.members.forEach(member => {
      yearSet.add(member.year);
    });
  });
  return Array.from(yearSet).sort((a, b) => b.localeCompare(a));
});

// 选择的届数
const selectedYear = ref('');

// 过滤后的部门成员
const filteredDepartments = computed(() => {
  if (!selectedYear.value) return departments;
  
  return departments.map(dept => ({
    ...dept,
    members: dept.members.filter(member => member.year === selectedYear.value)
  }));
});

// 弹窗控制
const dialogVisible = ref(false);
const currentDepartment = ref(null);

// 打开部门详情弹窗
const openDepartmentDetail = (dept) => {
  currentDepartment.value = dept;
  dialogVisible.value = true;
};
</script>

<template>
  <div class="departments">
    <h2 class="section-title">部门介绍</h2>
    <p class="section-subtitle">湖北大学校学生会下设6个部门，各部门协同合作，共同为同学们提供优质服务</p>
    
    <div class="departments-container">
      <el-card 
        v-for="dept in departments" 
        :key="dept.id" 
        class="department-card"
        shadow="hover"
        @click="openDepartmentDetail(dept)"
      >
        <template #header>
          <div class="card-header">
            <span class="department-icon">{{ dept.icon }}</span>
            <span class="department-name">{{ dept.name }}</span>
          </div>
        </template>
        <div class="department-content">
          <p class="department-description">{{ dept.description }}</p>
          <el-button type="primary" size="small" class="detail-button">查看详情</el-button>
        </div>
      </el-card>
    </div>
    
    <!-- 部门成员展示 -->
    <div class="members-section">
      <div class="members-header">
        <h3 class="members-title">部门成员</h3>
        <div class="year-selector">
          <el-select 
            v-model="selectedYear" 
            placeholder="选择届数"
            style="width: 200px"
          >
            <el-option label="全部届数" value=""></el-option>
            <el-option 
              v-for="year in years" 
              :key="year" 
              :label="year"
              :value="year"
            ></el-option>
          </el-select>
        </div>
      </div>
      <div v-for="dept in filteredDepartments" :key="dept.id" class="department-members">
        <h4 class="members-department-title">{{ dept.name }}</h4>
        <div v-if="dept.members.length > 0" class="members-container">
          <div 
            v-for="(member, index) in dept.members" 
            :key="index" 
            class="member-item"
          >
            <el-avatar :src="member.avatar" size="80"></el-avatar>
            <p class="member-name">{{ member.name }}</p>
            <p class="member-year">{{ member.year }}</p>
          </div>
        </div>
        <div v-else class="no-members">
          <p>该届数暂无成员</p>
        </div>
      </div>
    </div>
    
    <!-- 部门详情弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="currentDepartment?.name || '部门详情'"
      width="600px"
      destroy-on-close
    >
      <div v-if="currentDepartment" class="department-detail">
        <div class="detail-header">
          <span class="detail-icon">{{ currentDepartment.icon }}</span>
          <h3 class="detail-name">{{ currentDepartment.name }}</h3>
        </div>
        <div class="detail-content">
          <h4>部门简介：</h4>
          <p class="detail-description">{{ currentDepartment.detailedDescription }}</p>
          
          <h4>主要职责：</h4>
          <ul class="detail-responsibilities">
            <li v-for="(item, index) in currentDepartment.responsibilities" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.departments {
  padding: 2rem 0;
}

.section-title {
  text-align: center;
  margin-bottom: 1rem;
  color: #1a5276;
  font-size: 2rem;
}

.section-subtitle {
  text-align: center;
  margin-bottom: 2rem;
  color: #666;
  font-size: 1.1rem;
}

.departments-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.department-card {
  cursor: pointer;
  transition: transform 0.3s ease;
}

.department-card:hover {
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.department-icon {
  font-size: 2.5rem;
}

.department-name {
  font-size: 1.5rem;
  color: #1a5276;
  font-weight: bold;
}

.department-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.department-description {
  line-height: 1.6;
  color: #333;
  margin: 0;
}

.detail-button {
  align-self: flex-end;
  background-color: #1a5276;
  border-color: #1a5276;
}

.detail-button:hover {
  background-color: #154360;
  border-color: #154360;
}

/* 部门成员样式 */
.members-section {
  margin-top: 4rem;
}

.members-title {
  text-align: center;
  margin-bottom: 2rem;
  color: #C42021;
  font-size: 1.8rem;
}

.members-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.year-selector {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.member-year {
  margin-top: 0.5rem;
  font-size: 12px;
  color: #999999;
}

.no-members {
  text-align: center;
  padding: 2rem;
  color: #666666;
  font-style: italic;
}

.department-members {
  margin-bottom: 3rem;
}

.members-department-title {
  color: #333;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #1a5276;
  display: inline-block;
}

.members-container {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.member-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.member-name {
  margin: 0;
  color: #555;
  font-size: 0.9rem;
}

/* 详情弹窗样式 */
.department-detail {
  padding: 1rem 0;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.detail-icon {
  font-size: 3rem;
}

.detail-name {
  margin: 0;
  color: #1a5276;
  font-size: 1.8rem;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.detail-content h4 {
  margin: 0;
  color: #555;
  font-size: 1.2rem;
}

.detail-description {
  line-height: 1.8;
  color: #333;
  margin: 0;
  text-indent: 2em;
}

.detail-responsibilities {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin: 0;
}

.detail-responsibilities li {
  margin-bottom: 0.5rem;
  line-height: 1.6;
  color: #666;
}
</style>