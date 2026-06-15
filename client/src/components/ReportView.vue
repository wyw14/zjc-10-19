<template>
  <div class="card">
    <div v-if="loading" class="empty-note">加载中...</div>

    <template v-else-if="report">
      <div class="report-header">
        <h2>📊 题目使用报告</h2>
        <p class="report-subtitle">了解题库使用情况，判断是否需要扩充</p>
      </div>

      <div class="report-stats">
        <div class="report-stat-card purple">
          <div class="report-stat-icon">📚</div>
          <div class="report-stat-num">{{ report.totalQuestions }}</div>
          <div class="report-stat-label">题库总数</div>
        </div>
        <div class="report-stat-card green">
          <div class="report-stat-icon">✅</div>
          <div class="report-stat-num">{{ report.answeredCount }}</div>
          <div class="report-stat-label">已回答题数</div>
        </div>
        <div class="report-stat-card orange">
          <div class="report-stat-icon">🆕</div>
          <div class="report-stat-num">{{ report.neverUsedCount }}</div>
          <div class="report-stat-label">从未出现</div>
        </div>
        <div class="report-stat-card blue">
          <div class="report-stat-icon">📈</div>
          <div class="report-stat-num">{{ report.usageRate }}%</div>
          <div class="report-stat-label">使用覆盖率</div>
        </div>
      </div>

      <div class="usage-bar-section">
        <div class="usage-bar-header">
          <span>题库使用进度</span>
          <span class="usage-bar-detail">{{ report.usedCount }} / {{ report.totalQuestions }} 题已使用</span>
        </div>
        <div class="usage-bar-track">
          <div class="usage-bar-fill" :style="{ width: report.usageRate + '%' }"></div>
        </div>
        <div v-if="report.neverUsedCount > 0 && report.neverUsedCount / report.totalQuestions > 0.5" class="usage-warning">
          ⚠️ 超过半数题目从未使用，题量充足，可继续使用现有题库
        </div>
        <div v-else-if="report.neverUsedCount === 0" class="usage-warning danger">
          🔴 题库中所有题目都已出现过，建议尽快扩充题库以避免重复
        </div>
        <div v-else-if="report.neverUsedCount <= 2" class="usage-warning caution">
          🟡 仅剩 {{ report.neverUsedCount }} 题未使用，建议近期扩充题库
        </div>
        <div v-else class="usage-warning safe">
          🟢 还有 {{ report.neverUsedCount }} 题未使用，题库暂时充裕
        </div>
      </div>

      <div class="report-section">
        <h3 class="section-title">🗓️ 最近七天抽到的题目</h3>
        <div v-if="report.recentQuestions.length === 0" class="empty-note">近七天暂无记录</div>
        <div v-else class="recent-list">
          <div
            v-for="item in report.recentQuestions"
            :key="item.date"
            class="recent-item"
            :class="{ answered: item.answered, unanswered: !item.answered }"
          >
            <div class="recent-date">{{ formatShortDate(item.date) }}</div>
            <div class="recent-content">
              <div class="recent-question">{{ item.question }}</div>
              <span class="recent-status" :class="item.answered ? 'status-done' : 'status-pending'">
                {{ item.answered ? '已回答' : '未回答' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="report.neverUsedQuestions.length > 0" class="report-section">
        <h3 class="section-title" @click="showNeverUsed = !showNeverUsed" style="cursor: pointer;">
          📋 从未出现的题目
          <span class="toggle-hint">{{ showNeverUsed ? '▲ 收起' : '▼ 展开' }}</span>
        </h3>
        <div v-if="showNeverUsed" class="never-used-list">
          <div
            v-for="q in report.neverUsedQuestions"
            :key="q.id"
            class="never-used-item"
          >
            <span class="never-used-id">#{{ q.id }}</span>
            <span class="never-used-text">{{ q.question }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  loading: Boolean,
  report: Object
})

const showNeverUsed = ref(false)

function formatShortDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${d.getMonth() + 1}/${d.getDate()} ${weekdays[d.getDay()]}`
}
</script>
