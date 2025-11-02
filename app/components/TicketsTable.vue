<template>
  <div class="tickets-table">
    <table>
      <!-- <colgroup>
        <col style="width: 20%;">
        <col style="width: 20%;">
        <col style="width: 20%;">
        <col style="width: 20%;">
        <col style="width: auto; white-space: nowrap;">
      </colgroup> -->
      <thead>
        <tr>
          <th>Номер</th>
          <th>Статус</th>
          <th>Результат</th>
          <th>Дата</th>
          <th>Действие</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(ticket, index) in tickets" :key="ticket.id"
          :class="{ highlighted: changedTickets.includes(ticket.id) }">
          <td>{{ formatTicketNumber(ticket) }}</td>
          <td>
            <span class="status active">{{ ticket.status }}</span>
          </td>
          <td>{{ ticket.result }}</td>
          <td>{{ formatDate(ticket.date) }}</td>
          <td>
            <UiButton @click="onClick(ticket.id)"
              :color="changedTickets.includes(ticket.id) ? 'primary' : 'secondary'">
              {{ changedTickets.includes(ticket.id) ? 'Отправить' : 'Редактировать' }}
            </UiButton>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Ticket {
  id: number
  status: string
  result: string
  date: string
}

const props = defineProps<{
  tickets: Ticket[],
  changedTickets: Number[]
}>()

const emit = defineEmits(['edit', 'save']);

function formatTicketNumber(ticket: Ticket): string {
  const year = new Date(ticket.date).getFullYear().toString().slice(-2)
  return `${year}-${ticket.id}`
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

function onClick(id: number) {
  if (props.changedTickets.includes(id)) {
    emit('save', id)
  } else {
    emit('edit', id)
  }
}
</script>

<style scoped lang="scss">
.tickets-table {
  margin-top: 24px;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  width: calc(100% - 48px);
  margin: 24px;

  table {
    width: 100%;
    table-layout: auto;
    border-collapse: collapse;

    thead {
      background: #f9fafb;

      tr {
        background: #f7f7f7;
      }

      th {
        text-align: left;
        padding: 15px 20px;
        font-weight: 600;
        font-size: 14px;
        line-height: 130%;
        color: #8c8c8c;
      }
    }

    tbody {
      tr {
        border-top: 1px solid #e5e7eb;

        &.highlighted {
          background: #fffbea;
        }

        td {
          padding: 14px 20px;
          font-size: 16px;
          color: #374151;
          vertical-align: middle;
        }

        td:not(:last-child) {
          width: 25%;
        }

        td:last-child {
          text-align: center;
          width: 1px;
        }

        td:nth-child(1),
        td:nth-child(4) {
          color: #4e4e4e;
        }

        td:nth-child(3) {
          color: #8c8c8c;
        }
      }
    }
  }

  .status {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;

    &.active {
      background: #d1fae5;
      color: #059669;
    }
  }

  .edit-btn,
  .send-btn {
    padding: 6px 14px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .edit-btn {
    background: #fff;
    color: #374151;

    &:hover {
      background: #f3f4f6;
    }
  }

  .send-btn {
    background: #f97316;
    color: #fff;
    border: none;

    &:hover {
      background: #ea580c;
    }
  }
}
</style>
