<template>
  <div class="date-picker">
    <div class="date-inputs">
      <div class="date-input" @click="toggleCalendar('checkin')">
        <label>Check-in Date</label>
        <div class="value">
          <i class="fas fa-calendar"></i>
          <span>{{ formatDate(checkinDate) }}</span>
        </div>
      </div>
      <div class="date-input" @click="toggleCalendar('checkout')">
        <label>Check-out Date</label>
        <div class="value">
          <i class="fas fa-calendar"></i>
          <span>{{ formatDate(checkoutDate) }}</span>
        </div>
      </div>
    </div>

    <div v-if="showCalendar" class="calendar-overlay" @click="closeCalendar">
      <div class="calendar-container" @click.stop>
        <div class="calendar-header">
          <button type="button" @click="previousMonth" class="nav-btn">
            <i class="fas fa-chevron-left"></i>
          </button>
          <h3>{{ currentMonthYear }}</h3>
          <button type="button" @click="nextMonth" class="nav-btn">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>

        <div class="calendar-grid">
          <div class="weekday" v-for="day in weekdays" :key="day">{{ day }}</div>
          <div
            v-for="date in calendarDates"
            :key="date.key"
            class="calendar-day"
            :class="{
              'other-month': !date.isCurrentMonth,
              'disabled': date.isPast,
              'selected': isSelected(date),
              'in-range': isInRange(date),
              'range-start': isRangeStart(date),
              'range-end': isRangeEnd(date)
            }"
            @click="selectDate(date)"
          >
            {{ date.day }}
          </div>
        </div>

        <div class="calendar-footer">
          <button type="button" @click="clearDates" class="btn-clear">Clear</button>
          <button type="button" @click="closeCalendar" class="btn-apply">Apply</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DatePicker',
  props: {
    modelValue: {
      type: Object,
      default: () => ({ checkin: null, checkout: null })
    }
  },
  data() {
    return {
      showCalendar: false,
      selectingType: 'checkin', // 'checkin' or 'checkout'
      currentMonth: new Date().getMonth(),
      currentYear: new Date().getFullYear(),
      checkinDate: this.modelValue.checkin,
      checkoutDate: this.modelValue.checkout,
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    }
  },
  computed: {
    currentMonthYear() {
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ]
      return `${months[this.currentMonth]} ${this.currentYear}`
    },
    calendarDates() {
      const dates = []
      const firstDay = new Date(this.currentYear, this.currentMonth, 1)
      const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0)
      const prevLastDay = new Date(this.currentYear, this.currentMonth, 0)
      
      const firstDayOfWeek = firstDay.getDay()
      const lastDate = lastDay.getDate()
      const prevLastDate = prevLastDay.getDate()

      // Previous month days
      for (let i = firstDayOfWeek - 1; i >= 0; i--) {
        dates.push({
          day: prevLastDate - i,
          date: new Date(this.currentYear, this.currentMonth - 1, prevLastDate - i),
          isCurrentMonth: false,
          isPast: this.isPastDate(new Date(this.currentYear, this.currentMonth - 1, prevLastDate - i)),
          key: `prev-${i}`
        })
      }

      // Current month days
      for (let i = 1; i <= lastDate; i++) {
        const date = new Date(this.currentYear, this.currentMonth, i)
        dates.push({
          day: i,
          date: date,
          isCurrentMonth: true,
          isPast: this.isPastDate(date),
          key: `current-${i}`
        })
      }

      // Next month days
      const remainingDays = 42 - dates.length
      for (let i = 1; i <= remainingDays; i++) {
        dates.push({
          day: i,
          date: new Date(this.currentYear, this.currentMonth + 1, i),
          isCurrentMonth: false,
          isPast: false,
          key: `next-${i}`
        })
      }

      return dates
    }
  },
  methods: {
    toggleCalendar(type) {
      this.selectingType = type
      this.showCalendar = !this.showCalendar
    },
    closeCalendar() {
      this.showCalendar = false
      this.$emit('update:modelValue', {
        checkin: this.checkinDate,
        checkout: this.checkoutDate
      })
    },
    previousMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11
        this.currentYear--
      } else {
        this.currentMonth--
      }
    },
    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0
        this.currentYear++
      } else {
        this.currentMonth++
      }
    },
    selectDate(dateObj) {
      if (dateObj.isPast) return

      if (this.selectingType === 'checkin') {
        this.checkinDate = dateObj.date
        if (this.checkoutDate && this.checkoutDate <= this.checkinDate) {
          this.checkoutDate = null
        }
        this.selectingType = 'checkout'
      } else {
        if (this.checkinDate && dateObj.date > this.checkinDate) {
          this.checkoutDate = dateObj.date
        } else {
          this.checkinDate = dateObj.date
          this.checkoutDate = null
        }
      }
    },
    clearDates() {
      this.checkinDate = null
      this.checkoutDate = null
    },
    formatDate(date) {
      if (!date) return 'Select date'
      const d = new Date(date)
      return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`
    },
    isPastDate(date) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return date < today
    },
    isSelected(dateObj) {
      if (!dateObj.date) return false
      return (
        this.isSameDate(dateObj.date, this.checkinDate) ||
        this.isSameDate(dateObj.date, this.checkoutDate)
      )
    },
    isInRange(dateObj) {
      if (!this.checkinDate || !this.checkoutDate || !dateObj.date) return false
      return dateObj.date > this.checkinDate && dateObj.date < this.checkoutDate
    },
    isRangeStart(dateObj) {
      return this.isSameDate(dateObj.date, this.checkinDate)
    },
    isRangeEnd(dateObj) {
      return this.isSameDate(dateObj.date, this.checkoutDate)
    },
    isSameDate(date1, date2) {
      if (!date1 || !date2) return false
      const d1 = new Date(date1)
      const d2 = new Date(date2)
      return (
        d1.getDate() === d2.getDate() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getFullYear() === d2.getFullYear()
      )
    }
  },
  watch: {
    modelValue: {
      handler(newVal) {
        this.checkinDate = newVal.checkin
        this.checkoutDate = newVal.checkout
      },
      deep: true
    }
  }
}
</script>

<style scoped>
.date-picker {
  position: relative;
}

.date-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.date-input {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.date-input:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.date-input label {
  display: block;
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.date-input .value {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  color: #1e293b;
  font-weight: 600;
}

.date-input .value i {
  color: #667eea;
  font-size: 1.25rem;
}

.calendar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.calendar-container {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.calendar-header h3 {
  font-size: 1.25rem;
  color: #1e293b;
  font-weight: 700;
}

.nav-btn {
  background: #f1f5f9;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  color: #475569;
}

.nav-btn:hover {
  background: #667eea;
  color: white;
  transform: scale(1.05);
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.5rem;
}

.weekday {
  text-align: center;
  font-size: 0.875rem;
  font-weight: 700;
  color: #64748b;
  padding: 0.5rem 0;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  color: #1e293b;
}

.calendar-day:hover:not(.disabled) {
  background: #f1f5f9;
  transform: scale(1.1);
}

.calendar-day.other-month {
  color: #cbd5e1;
}

.calendar-day.disabled {
  color: #e2e8f0;
  cursor: not-allowed;
}

.calendar-day.selected {
  background: #667eea;
  color: white;
}

.calendar-day.in-range {
  background: rgba(102, 126, 234, 0.1);
}

.calendar-day.range-start {
  background: linear-gradient(90deg, transparent 50%, rgba(102, 126, 234, 0.1) 50%);
}

.calendar-day.range-end {
  background: linear-gradient(90deg, rgba(102, 126, 234, 0.1) 50%, transparent 50%);
}

.calendar-day.range-start.selected,
.calendar-day.range-end.selected {
  background: #667eea;
  color: white;
}

.calendar-footer {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn-clear,
.btn-apply {
  flex: 1;
  padding: 0.875rem;
  border-radius: 12px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
}

.btn-clear {
  background: #f1f5f9;
  color: #475569;
}

.btn-clear:hover {
  background: #e2e8f0;
}

.btn-apply {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-apply:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

@media (max-width: 768px) {
  .date-inputs {
    grid-template-columns: 1fr;
  }

  .calendar-container {
    padding: 1.5rem;
  }
}
</style>
