<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage, ElDialog } from 'element-plus';

// 扩展活动数据，从JSON文件获取
const activities = ref([]);

// 从JSON文件获取活动数据
const fetchActivities = async () => {
  try {
    console.log('开始获取活动数据...');
    const response = await fetch('/data/activities.json');
    console.log('响应状态:', response.status, response.statusText);
    
    if (!response.ok) {
      throw new Error(`HTTP错误! 状态: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('解析后的数据:', data);
    activities.value = data;
    console.log('activities.value:', activities.value);
    
    ElMessage.success(`成功加载${data.length}条活动数据`);
  } catch (error) {
    console.error('加载活动数据时发生错误:', error);
    ElMessage.error('加载活动数据失败');
  }
};

// 组件挂载时获取数据
onMounted(() => {
  fetchActivities();
});

// 查询条件
const searchForm = ref({
  organizer: '',
  personInCharge: '',
  date: ''
});

// 分页参数
const currentPage = ref(1);
const pageSize = ref(10);

// 计算过滤后的活动
const filteredActivities = computed(() => {
  return activities.value.filter(activity => {
    const matchesOrganizer = searchForm.value.organizer ? 
      activity.organizer.includes(searchForm.value.organizer) : true;
    const matchesPersonInCharge = searchForm.value.personInCharge ? 
      activity.personInCharge.includes(searchForm.value.personInCharge) : true;
    const matchesDate = searchForm.value.date ? 
      activity.date.includes(searchForm.value.date) : true;
    
    return matchesOrganizer && matchesPersonInCharge && matchesDate;
  });
});

// 计算分页后的活动
const paginatedActivities = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredActivities.value.slice(start, end);
});

// 总记录数
const totalActivities = computed(() => filteredActivities.value.length);

// 重置查询条件
const resetForm = () => {
  searchForm.value = {
    organizer: '',
    personInCharge: '',
    date: ''
  };
  currentPage.value = 1;
};

// 查询活动
const searchActivities = () => {
  currentPage.value = 1;
  ElMessage.success('查询完成');
};

// 活动详情弹窗
const detailDialogVisible = ref(false);
const currentActivity = ref(null);

// 查看详情
const viewDetail = (activity) => {
  currentActivity.value = activity;
  detailDialogVisible.value = true;
};

// 关闭详情弹窗
const closeDetailDialog = () => {
  detailDialogVisible.value = false;
  setTimeout(() => {
    currentActivity.value = null;
  }, 300);
};

// 分页事件处理
const handleSizeChange = (newSize) => {
  pageSize.value = newSize;
};

const handleCurrentChange = (newCurrent) => {
  currentPage.value = newCurrent;
};
</script>

<template>
  <div class="activities">
    <h2 class="section-title">活动展示</h2>
    <p class="section-subtitle">回顾学生会组织的精彩活动，感受校园生活的丰富多彩</p>
    
    <!-- 查询表单 -->
    <div class="search-form">
      <el-form :inline="true" :model="searchForm" class="demo-form-inline">
        <el-form-item label="负责部门">
          <el-input 
            v-model="searchForm.organizer" 
            placeholder="请输入负责部门"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="负责人">
          <el-input 
            v-model="searchForm.personInCharge" 
            placeholder="请输入负责人"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="举办时间">
          <el-input 
            v-model="searchForm.date" 
            placeholder="请输入举办时间"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="searchActivities">查询</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 活动列表 -->
    <div class="activities-container">
      <div 
        v-for="activity in paginatedActivities" 
        :key="activity.id" 
        class="activity-card"
      >
        <div class="activity-image">
          <img v-if="activity.image.includes('http') || activity.image.includes('img/')" :src="activity.image" :alt="activity.title" />
          <span v-else>{{ activity.image }}</span>
        </div>
        <div class="activity-content">
          <div class="activity-header">
            <h3 class="activity-title">{{ activity.title }}</h3>
            <span class="activity-organizer">{{ activity.organizer }}</span>
          </div>
          <div class="activity-info">
            <span class="activity-date">{{ activity.date }}</span>
            <span class="activity-location">{{ activity.location }}</span>
            <span class="activity-person">{{ activity.personInCharge }}</span>
          </div>
          <p class="activity-description">{{ activity.description }}</p>
          <el-button type="primary" @click="viewDetail(activity)">查看详情</el-button>
        </div>
      </div>
      
      <!-- 没有活动数据时的提示 -->
      <div v-if="paginatedActivities.length === 0" class="no-activities">
        <p>暂无活动数据</p>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalActivities"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      ></el-pagination>
    </div>
    
    <!-- 活动详情弹窗 -->
    <ElDialog
      v-model="detailDialogVisible"
      :title="currentActivity?.title || '活动详情'"
      width="80%"
      :before-close="closeDetailDialog"
      custom-class="activity-detail-dialog"
    >
      <div class="activity-detail" v-if="currentActivity">
        <!-- 活动图片 -->
        <div class="activity-detail-image">
          <img :src="currentActivity.image" :alt="currentActivity.title" />
        </div>
        
        <!-- 活动信息 -->
        <div class="activity-detail-info">
          <div class="activity-detail-item">
            <span class="label">活动时间：</span>
            <span class="value">{{ currentActivity.date }}</span>
          </div>
          <div class="activity-detail-item">
            <span class="label">活动地点：</span>
            <span class="value">{{ currentActivity.location }}</span>
          </div>
          <div class="activity-detail-item">
            <span class="label">负责部门：</span>
            <span class="value">{{ currentActivity.organizer }}</span>
          </div>
          <div class="activity-detail-item">
            <span class="label">负责人：</span>
            <span class="value">{{ currentActivity.personInCharge }}</span>
          </div>
          <div class="activity-detail-item">
            <span class="label">联系电话：</span>
            <span class="value">{{ currentActivity.phone }}</span>
          </div>
        </div>
        
        <!-- 活动介绍 -->
        <div class="activity-detail-description">
          <h3>活动介绍</h3>
          <p>{{ currentActivity.description }}</p>
        </div>
        
        <!-- 活动详情内容 -->
        <div class="activity-detail-content" v-if="currentActivity.content">
          <h3>活动详情</h3>
          <div v-html="currentActivity.content"></div>
        </div>
      </div>
    </ElDialog>
  </div>
</template>

<style scoped>
.activities {
  padding: 2rem 0;
  max-width: 1200px;
  margin: 0 auto;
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

.search-form {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.activities-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.activity-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: row;
  height: 200px;
}

.activity-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.activity-image {
  width: 200px;
  height: 100%;
  background-color: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.activity-content {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.activity-title {
  color: #1a5276;
  font-size: 1.4rem;
  margin: 0;
  flex: 1;
}

.activity-organizer {
  background-color: #1a5276;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  white-space: nowrap;
}

.activity-info {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  color: #666;
  font-size: 0.9rem;
  flex-wrap: wrap;
}

.activity-person {
  color: #1a5276;
  font-weight: 500;
}

.activity-description {
  flex: 1;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.pagination {
  text-align: center;
  padding: 1rem 0;
}

/* 活动详情弹窗样式 */
.activity-detail-dialog {
  .el-dialog__header {
    background-color: #C42021;
    color: white;
  }
  
  .el-dialog__title {
    color: white;
    font-size: 1.5rem;
  }
  
  .el-dialog__headerbtn {
    color: white;
  }
}

.activity-detail {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.activity-detail-image {
  width: 100%;
  height: 400px;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
}

.activity-detail-info {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  padding: 1.5rem;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.activity-detail-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 200px;
}

.activity-detail-item .label {
  font-weight: bold;
  color: #1a5276;
}

.activity-detail-item .value {
  color: #333;
}

.activity-detail-description,
.activity-detail-content {
  padding: 0 1rem;
}

.activity-detail-description h3,
.activity-detail-content h3 {
  color: #1a5276;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  border-bottom: 2px solid #C42021;
  padding-bottom: 0.5rem;
  display: inline-block;
}

.activity-detail-description p,
.activity-detail-content p {
  color: #333;
  line-height: 1.8;
  text-align: justify;
  margin-bottom: 1rem;
}

.activity-detail-content {
  img {
    max-width: 100%;
    height: auto;
    max-height: 500px;
    object-fit: contain;
    margin: 1rem 0;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .image-gallery {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin: 1rem 0;
  }

  .image-gallery img {
    width: 100%;
    height: auto;
    max-height: 400px;
    object-fit: cover;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .activity-card {
    flex-direction: column;
    height: auto;
  }
  
  .activity-image {
    width: 100%;
    height: 150px;
  }
  
  .activity-info {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .activity-detail-image {
    height: 250px;
  }
  
  .activity-detail-info {
    flex-direction: column;
    gap: 1rem;
  }
  
  .activity-detail-item {
    min-width: auto;
  }
}
</style>