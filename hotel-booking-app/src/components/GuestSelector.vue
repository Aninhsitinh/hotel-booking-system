<template>
  <div class="guest-selector">
    <div class="selector-trigger" @click="toggleDropdown">
      <label>Guests & Rooms</label>
      <div class="value">
        <i class="fas fa-users"></i>
        <span>{{ guestSummary }}</span>
        <i class="fas fa-chevron-down" :class="{ 'rotated': showDropdown }"></i>
      </div>
    </div>

    <div v-if="showDropdown" class="dropdown-overlay" @click="closeDropdown">
      <div class="dropdown-container" @click.stop>
        <h3>Select Number of Guests</h3>

        <div class="guest-row">
          <div class="guest-info">
            <div class="guest-label">
              <i class="fas fa-user"></i>
              <span>Adults</span>
            </div>
            <span class="guest-description">Ages 13 or above</span>
          </div>
          <div class="counter">
            <button type="button" @click="decrement('adults')" :disabled="guests.adults <= 1">
              <i class="fas fa-minus"></i>
            </button>
            <span class="count">{{ guests.adults }}</span>
            <button type="button" @click="increment('adults')" :disabled="guests.adults >= maxGuests">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>

        <div class="guest-row">
          <div class="guest-info">
            <div class="guest-label">
              <i class="fas fa-child"></i>
              <span>Children</span>
            </div>
            <span class="guest-description">Ages 0-12</span>
          </div>
          <div class="counter">
            <button type="button" @click="decrement('children')" :disabled="guests.children <= 0">
              <i class="fas fa-minus"></i>
            </button>
            <span class="count">{{ guests.children }}</span>
            <button type="button" @click="increment('children')" :disabled="guests.children >= maxGuests">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>

        <div class="guest-row">
          <div class="guest-info">
            <div class="guest-label">
              <i class="fas fa-door-open"></i>
              <span>Rooms</span>
            </div>
            <span class="guest-description">Guest rooms</span>
          </div>
          <div class="counter">
            <button type="button" @click="decrement('rooms')" :disabled="guests.rooms <= 1">
              <i class="fas fa-minus"></i>
            </button>
            <span class="count">{{ guests.rooms }}</span>
            <button type="button" @click="increment('rooms')" :disabled="guests.rooms >= maxRooms">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>

        <div class="dropdown-footer">
          <button type="button" @click="resetGuests" class="btn-reset">
            <i class="fas fa-redo"></i>
            Reset
          </button>
          <button type="button" @click="applySelection" class="btn-apply">
            <i class="fas fa-check"></i>
            Apply
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GuestSelector',
  props: {
    modelValue: {
      type: Object,
      default: () => ({ adults: 2, children: 0, rooms: 1 })
    },
    maxGuests: {
      type: Number,
      default: 10
    },
    maxRooms: {
      type: Number,
      default: 5
    }
  },
  data() {
    return {
      showDropdown: false,
      guests: {
        adults: this.modelValue.adults || 2,
        children: this.modelValue.children || 0,
        rooms: this.modelValue.rooms || 1
      }
    }
  },
  computed: {
    guestSummary() {
      const totalGuests = this.guests.adults + this.guests.children
      const parts = []
      
      parts.push(`${totalGuests} guest${totalGuests > 1 ? 's' : ''}`)
      parts.push(`${this.guests.rooms} room${this.guests.rooms > 1 ? 's' : ''}`)
      
      return parts.join(', ')
    }
  },
  methods: {
    toggleDropdown() {
      this.showDropdown = !this.showDropdown
    },
    closeDropdown() {
      this.showDropdown = false
    },
    increment(type) {
      if (type === 'adults' && this.guests.adults < this.maxGuests) {
        this.guests.adults++
      } else if (type === 'children' && this.guests.children < this.maxGuests) {
        this.guests.children++
      } else if (type === 'rooms' && this.guests.rooms < this.maxRooms) {
        this.guests.rooms++
      }
    },
    decrement(type) {
      if (type === 'adults' && this.guests.adults > 1) {
        this.guests.adults--
      } else if (type === 'children' && this.guests.children > 0) {
        this.guests.children--
      } else if (type === 'rooms' && this.guests.rooms > 1) {
        this.guests.rooms--
      }
    },
    resetGuests() {
      this.guests = {
        adults: 2,
        children: 0,
        rooms: 1
      }
    },
    applySelection() {
      this.$emit('update:modelValue', { ...this.guests })
      this.closeDropdown()
    }
  },
  watch: {
    modelValue: {
      handler(newVal) {
        this.guests = { ...newVal }
      },
      deep: true
    }
  }
}
</script>

<style scoped>
.guest-selector {
  position: relative;
}

.selector-trigger {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.selector-trigger:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.selector-trigger label {
  display: block;
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.selector-trigger .value {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  color: #1e293b;
  font-weight: 600;
}

.selector-trigger .value > i:first-child {
  color: #667eea;
  font-size: 1.25rem;
}

.selector-trigger .value .fa-chevron-down {
  margin-left: auto;
  font-size: 0.875rem;
  color: #64748b;
  transition: transform 0.3s ease;
}

.selector-trigger .value .fa-chevron-down.rotated {
  transform: rotate(180deg);
}

.dropdown-overlay {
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

.dropdown-container {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 450px;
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

.dropdown-container h3 {
  font-size: 1.5rem;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.guest-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.guest-row:last-of-type {
  border-bottom: none;
}

.guest-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.guest-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
}

.guest-label i {
  color: #667eea;
  width: 20px;
}

.guest-description {
  font-size: 0.875rem;
  color: #64748b;
  margin-left: 1.95rem;
}

.counter {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f8fafc;
  border-radius: 12px;
  padding: 0.5rem;
}

.counter button {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: white;
  color: #667eea;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.counter button:hover:not(:disabled) {
  background: #667eea;
  color: white;
  transform: scale(1.1);
}

.counter button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.counter .count {
  min-width: 30px;
  text-align: center;
  font-weight: 700;
  font-size: 1.125rem;
  color: #1e293b;
}

.dropdown-footer {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #f1f5f9;
}

.btn-reset,
.btn-apply {
  flex: 1;
  padding: 0.875rem;
  border-radius: 12px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-reset {
  background: #f1f5f9;
  color: #475569;
}

.btn-reset:hover {
  background: #e2e8f0;
  transform: translateY(-2px);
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
  .dropdown-container {
    padding: 1.5rem;
  }

  .guest-label {
    font-size: 0.9375rem;
  }

  .counter {
    gap: 0.75rem;
  }

  .counter button {
    width: 32px;
    height: 32px;
  }
}
</style>
