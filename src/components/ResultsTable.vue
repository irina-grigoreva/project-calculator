<script setup>
import { ref, computed } from 'vue';
import IconDownload from './icons/IconDownload.vue';
import FooterBanner from './FooterBanner.vue';

const props = defineProps({
  resData: {
    type: Array,
    default: () => [],
  },
  rowsData: {
    type: Array,
    default: () => [],
  },
  screenWidth: {
    type: Number,
    default: () => 1,
  },
});

function formatNumber(value) {
  if (typeof value !== 'number') value = Number(value);
  if (isNaN(value)) return '-';

  const fixed = value.toFixed(2);
  const trimmed = fixed.replace(/\.?0+$/, '');

  return trimmed.includes('.') ? trimmed : trimmed + '.00';
}

// csv
function convertToCSV(data) {
  const array = Array.isArray(data) ? data : [data];
  if (!array.length) return '';

  const headers = Object.keys(array[0]);
  const csvRows = [headers.join(',')];

  for (const row of array) {
    const values = headers.map((header) => {
      const value = row[header] ?? '';
      return `"${String(value).replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
}

function downloadCSV(csvContent, filename = 'data.csv') {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function downloadToCSV() {
  const cleanedData = props.resData.map(({ reqId, ...rest }) => rest);
  const csv = convertToCSV(cleanedData);
  const filename = `export_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.csv`;
  downloadCSV(csv, filename);
}

const totalPrice = computed(() => {
  let totalUsd = props.resData.reduce((sum, item, index) => {
    const price = Number(item['Default Duty Impact']);
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  let totalEur = props.resData.reduce((sum, item, index) => {
    if (props.rowsData[index]?.cur === 'eur') {
      const price = Number(item['Default Duty Impact']);
      return sum + (isNaN(price) ? 0 : price);
    }
    return sum;
  }, 0);

  return 'USD ' + formatNumber(totalUsd);
});

function formatDutyRates(value) {
  const clean = (value || '').trim();
  return clean ? clean.split(';').join('<br>') : '—';
}
</script>

<template>
  <!-- <div class="table-title">
    <p>Total Tariffs:<br>
      <strong v-html="totalPrice ?? '-'"></strong>
    </p>
  </div> -->
  <div class="table-row-main">
    <div class="table-row-wrap">
      <div class="header" v-if="screenWidth > 991">
        <div class="table-row title">
          <div></div>
          <div>COI</div>
          <div>COE</div>
          <div>COO</div>
          <div>Primary HTS Code</div>
          <div>Primary HTS Tariff</div>
          <div>Additional HTS Codes</div>
          <div>Additional HTS Type</div>
          <div>Additional HTS Tariff</div>
          <div>FOB Value</div>
          <div>Total Duty Impact</div>
          <div>Potential FTAs</div>
        </div>
      </div>
      <div class="body">
        <template v-for="(row, n) in props.resData" :key="n">
          <div class="table-row" v-if="row.reqId">
            <div class="number">
              <span>{{ n + 1 }}</span>
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>COI:</strong></span>
              {{ row.coi ?? '—' }}
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>COE:</strong></span>
              {{ row.coe ?? '—' }}
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>COO:</strong></span>
              {{ row.coo ?? '—' }}
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Primary HTS Code:</strong></span>
              {{ row['Primary HS Code'] ?? '—' }}
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Primary HTS Tariff:</strong></span>
              {{ row['Primary HS Duty Rate'] ?? '—' }}
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Additional HTS Codes:</strong></span>
              <div class="p-0" v-html="formatDutyRates(row['Additional HTS Codes'])"></div>
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Additional HTS Type:</strong></span>
              <div class="p-0" v-html="formatDutyRates(row['Additional HTS Type'])"></div>
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Additional HTS Tariff:</strong></span>
              <div class="p-0" v-html="formatDutyRates(row['Additional HTS Duty Rates'])"></div>
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>FOB Value:</strong></span>
              <span class="line"
                >{{
                  row['FOB Value'] && props.rowsData[n].cur === 'usd'
                    ? '$ '
                    : row['FOB Value'] && props.rowsData[n].cur === 'eur'
                      ? '€ '
                      : ''
                }}
                {{ formatNumber(row['FOB Value']) ?? '—' }}</span
              >
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Total Duty Impact:</strong></span>
              <span class="line"
                ><strong>$ {{ row['Default Duty Impact'] ?? '—' }}</strong></span
              >
            </div>
            <div>
              <span v-if="screenWidth <= 991"><strong>Potential FTAs:</strong></span>
              <div class="p-0" v-html="formatDutyRates(row['Potential FTAs'])"></div>
            </div>
          </div>
        </template>

        <div class="form-button-row">
          <button :class="'form-button btn-3' + buttonClass" @click="downloadToCSV">
            <span> <IconDownload /> Download Results </span>
            <div class="loading-bounce">
              <div class="loading-bounce__dot" />
            </div>
          </button>
        </div>

        <FooterBanner />
      </div>
    </div>
  </div>
</template>

<style scoped>
#app .line strong,
#app .line {
  white-space: nowrap;

  @media (max-width: 991px) {
    text-align: left !important;
    margin: 0 !important;
  }
}

.form-button-row {
  padding: 40px 0;

  @media (max-width: 991px) {
    padding: 40px 0 20px;
  }
}

.table-title {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 40px 0;

  p {
    color: #282828;
    text-align: center;
    /* Desktop/h3 */
    font-family: 'Graphik', sans-serif;
    font-size: 34px;
    font-style: normal;
    font-weight: 300;
    line-height: normal;

    strong {
      color: #282828;
      font-size: 34px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
    }
  }
}

.header,
.body {
  .table-row {
    grid-template-columns:
      minmax(40px, 1fr) minmax(40px, 1fr) minmax(40px, 1fr) minmax(40px, 1fr)
      minmax(60px, 2fr) minmax(70px, 2.5fr) minmax(65px, 2.4fr) minmax(65px, 2.4fr)
      minmax(80px, 3fr) minmax(65px, 2.2fr) minmax(65px, 2.2fr) minmax(110px, 4fr);
    gap: 0.2vw !important;

    @media (max-width: 991px) {
      display: flex !important;
      flex-direction: column !important;
    }

    & > div {
      text-align: center !important;
      display: flex;
      justify-content: center;
      color: #282828;
      text-align: center;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%;
      padding: 0.5vw;

      @media (max-width: 1440px) {
        font-size: 12px;
      }

      @media (max-width: 991px) {
        font-size: 16px;
      }

      @media (max-width: 500px) {
        font-size: 14px;
      }

      & > .p-0 {
        padding: 0 !important;
        text-align: center;

        @media (max-width: 991px) {
          text-align: left;
        }
      }

      @media (max-width: 991px) {
        text-align: left !important;
        padding: 5px 10px;
        display: grid;
        grid-template-columns: 1fr 1fr;
      }

      span {
        @media (max-width: 991px) {
          text-align: left;
          margin-left: clamp(10px, 20%, 120px) !important;
          margin-right: 20px;
        }

        @media (max-width: 500px) {
          margin-left: 15px !important;
        }
      }

      &:last-child {
        justify-content: flex-end;
        text-align: right;
        text-transform: uppercase;

        & > .p-0 {
          padding: 0 !important;
          text-align: right;

          @media (max-width: 991px) {
            text-align: left !important;
          }
        }
      }
    }
  }
}

.table-row:nth-child(odd) {
  background-color: #f8f8f8;
  border-bottom: 1px solid #ebebeb;
}

.header {
  border-top: 1px solid var(--Light-Carbon, #ebebeb);
  border-bottom: 1px solid var(--Light-Carbon, #ebebeb);
  background-color: #fff;

  .table-row {
    background-color: #fff;
    color: #282828;
    text-align: center;
    font-family: 'Graphik', sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }
}
.form-button {
  color: #282828;
  font-family: 'Graphik', sans-serif;
  font-size: 15px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  border-radius: 3px;
  border: 2px solid #282828;
  display: flex;
  padding: 15px 30px;
  justify-content: center;
  align-items: center;
  max-width: 175px;
  height: 48px;
  cursor: pointer;
  min-width: 210px;
  white-space: nowrap;
  background-color: #fff;
  transition-duration: 0.4s;

  @media (max-width: 767px) {
    max-width: 100%;
  }

  svg {
    fill: black;
    transition-duration: 0.4s;
  }

  &:hover {
    background-color: #282828;
    color: #fff;

    svg {
      fill: #fff;
    }
  }

  &.button--loading {
    color: transparent;
    position: relative;
    background-color: rgba(0, 0, 0, 0.6);
    cursor: not-allowed;
  }
}
</style>
