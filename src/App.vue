<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

import VueSelect from 'vue3-select-component';
import ToolingIcon from './components/icons/IconTooling.vue';
import IconLink from './components/icons/IconLink.vue';
import ResultsTable from './components/ResultsTable.vue';
import PopupItem from './components/PopupItem2.vue';
import FooterBanner from './components/FooterBanner.vue';

let buttonClass = ref('');
let countRows = ref(5);
let disabledBtn = ref(false);
let viewPopup = ref(false);
let viewPopupError = ref(false);
let resData = ref([]);
let step2 = ref(false);
let sendForm = ref(false);
let errorMessage = ref('');

const screenWidth = ref(window.innerWidth);

const rowsData = ref([]);

let reqIdCounter = 1;

function addRows() {
  const newRow = {
    reqId: reqIdCounter++,
    coi: '',
    cur: 'usd',
    province: '',
    coe: '',
    coo: '',
    hsNum: '',
    custUnitP: '',
    classError: false,
    errorHtsCode: false,
  };
  rowsData.value.push(newRow);
}

for (let i = 0; i < 5; i++) {
  addRows();
}

function addExtraRows() {
  for (let i = 0; i < 5; i++) {
    addRows();
  }

  countRows.value = 10;
}

const currency = [
  { label: 'USD', value: 'usd' },
  { label: 'EUR', value: 'eur' },
];

const provinces = [
  { label: 'Acre', value: 'AC', countryId: 'BR' },
  { label: 'Alagoas', value: 'AL', countryId: 'BR' },
  { label: 'Alberta', value: 'AB', countryId: 'CA' },
  { label: 'Amapa', value: 'AP', countryId: 'BR' },
  { label: 'Amazonas', value: 'AM', countryId: 'BR' },
  { label: 'Bahia', value: 'BA', countryId: 'BR' },
  { label: 'Bonaire', value: 'BO', countryId: 'BQ' },
  { label: 'British Columbia', value: 'BC', countryId: 'CA' },
  { label: 'Ceara', value: 'CE', countryId: 'BR' },
  { label: 'Distrito Federal', value: 'DF', countryId: 'BR' },
  { label: 'Espirito Santo', value: 'ES', countryId: 'BR' },
  { label: 'Frontier Region', value: 'R2', countryId: 'MX' },
  { label: 'Goias', value: 'GO', countryId: 'BR' },
  { label: 'Manitoba', value: 'MB', countryId: 'CA' },
  { label: 'Maranhao', value: 'MA', countryId: 'BR' },
  { label: 'Mato Grosso', value: 'MT', countryId: 'BR' },
  { label: 'Mato Grosso Do Sul', value: 'MS', countryId: 'BR' },
  { label: 'Minas Gerais', value: 'MG', countryId: 'BR' },
  { label: 'New Brunswick', value: 'NB', countryId: 'CA' },
  { label: 'Newfoundland', value: 'NL', countryId: 'CA' },
  { label: 'North Frontier Zone', value: 'R1', countryId: 'MX' },
  { label: 'Nova Scotia', value: 'NS', countryId: 'CA' },
  { label: 'NW Territories', value: 'NT', countryId: 'CA' },
  { label: 'Nunavut', value: 'NU', countryId: 'CA' },
  { label: 'Ontario', value: 'ON', countryId: 'CA' },
  { label: 'Other', value: 'OH', countryId: 'MX' },
  { label: 'Para', value: 'PA', countryId: 'BR' },
  { label: 'Paraiba', value: 'PB', countryId: 'BR' },
  { label: 'Parana', value: 'PR', countryId: 'BR' },
  { label: 'Pernambuco', value: 'PE', countryId: 'BR' },
  { label: 'Piaui', value: 'PI', countryId: 'BR' },
  { label: 'Prince Edward Island', value: 'PE', countryId: 'CA' },
  { label: 'Quebec', value: 'QC', countryId: 'CA' },
  { label: 'Rio De Janeiro', value: 'RJ', countryId: 'BR' },
  { label: 'Rio Grande Do Norte', value: 'RN', countryId: 'BR' },
  { label: 'Rio Grande Do Sul', value: 'RS', countryId: 'BR' },
  { label: 'Rondonia', value: 'RO', countryId: 'BR' },
  { label: 'Roraima', value: 'RR', countryId: 'BR' },
  { label: 'Saba', value: 'SA', countryId: 'BQ' },
  { label: 'Santa Catarina', value: 'SC', countryId: 'BR' },
  { label: 'Sao Paulo', value: 'SP', countryId: 'BR' },
  { label: 'Saskatchewan', value: 'SK', countryId: 'CA' },
  { label: 'Sergipe', value: 'SE', countryId: 'BR' },
  { label: 'Sint Eustatius', value: 'SE', countryId: 'BQ' },
  { label: 'Tocantins', value: 'TO', countryId: 'BR' },
  { label: 'Yukon Territory', value: 'YT', countryId: 'CA' },
];

const country = [
  { label: 'United States Of America', value: 'US' },
  { label: 'United States Virgin Islands', value: 'VI' },
  { label: 'Afghanistan', value: 'AF' },
  { label: 'Albania', value: 'AL' },
  { label: 'Algeria', value: 'DZ' },
  { label: 'Aland Islands', value: 'AX' },
  { label: 'American Samoa', value: 'AS' },
  { label: 'Andorra', value: 'AD' },
  { label: 'Angola', value: 'AO' },
  { label: 'Anguilla', value: 'AI' },
  { label: 'Antigua And Barbuda', value: 'AG' },
  { label: 'Argentina', value: 'AR' },
  { label: 'Armenia', value: 'AM' },
  { label: 'Aruba', value: 'AW' },
  { label: 'Australia', value: 'AU' },
  { label: 'Austria', value: 'AT' },
  { label: 'Azerbaijan', value: 'AZ' },
  { label: 'Bahamas', value: 'BS' },
  { label: 'Bahrain', value: 'BH' },
  { label: 'Bangladesh', value: 'BD' },
  { label: 'Barbados', value: 'BB' },
  { label: 'Belarus', value: 'BY' },
  { label: 'Belgium', value: 'BE' },
  { label: 'Belize', value: 'BZ' },
  { label: 'Benin', value: 'BJ' },
  { label: 'Bermuda', value: 'BM' },
  { label: 'Bhutan', value: 'BT' },
  { label: 'Bolivia', value: 'BO' },
  { label: 'Bosnia & Herzegovina', value: 'BA' },
  { label: 'Botswana', value: 'BW' },
  { label: 'Brazil', value: 'BR' },
  { label: 'British Virgin Island', value: 'VG' },
  { label: 'Brunei', value: 'BN' },
  { label: 'Bulgaria', value: 'BG' },
  { label: 'Burkina Faso', value: 'BF' },
  { label: 'Burundi', value: 'BI' },
  { label: 'Cambodia', value: 'KH' },
  { label: 'Cameroon', value: 'CM' },
  { label: 'Canada', value: 'CA' },
  { label: 'Cape Verde', value: 'CV' },
  { label: 'Cayman Islands', value: 'KY' },
  { label: 'Central African Republic', value: 'CF' },
  { label: 'Chad', value: 'TD' },
  { label: 'Chile', value: 'CL' },
  { label: 'China', value: 'CN' },
  { label: 'Colombia', value: 'CO' },
  { label: 'Comoros', value: 'KM' },
  { label: 'Congo (Democratic Republic Of The)', value: 'CD' },
  { label: 'Congo (Republic Of The)', value: 'CG' },
  { label: 'Cook Islands', value: 'CK' },
  { label: 'Costa Rica', value: 'CR' },
  { label: "Côte D'Ivoire", value: 'CI' },
  { label: 'Croatia', value: 'HR' },
  { label: 'Cuba', value: 'CU' },
  { label: 'Curacao', value: 'CW' },
  { label: 'Cyprus', value: 'CY' },
  { label: 'Czech Republic', value: 'CZ' },
  { label: 'Denmark', value: 'DK' },
  { label: 'Djibouti', value: 'DJ' },
  { label: 'Dominica', value: 'DM' },
  { label: 'Dominican Republic', value: 'DO' },
  { label: 'Ecuador', value: 'EC' },
  { label: 'Egypt', value: 'EG' },
  { label: 'El Salvador', value: 'SV' },
  { label: 'Equatorial Guinea', value: 'GQ' },
  { label: 'Estonia', value: 'EE' },
  { label: 'Eswatini (Kingdom Of)', value: 'SZ' },
  { label: 'Ethiopia', value: 'ET' },
  { label: 'Falkland Islands', value: 'FK' },
  { label: 'Fiji', value: 'FJ' },
  { label: 'Finland', value: 'FI' },
  { label: 'France', value: 'FR' },
  { label: 'French Guiana', value: 'GF' },
  { label: 'French Polynesia', value: 'PF' },
  { label: 'Gabon', value: 'GA' },
  { label: 'Gambia', value: 'GM' },
  { label: 'Georgia', value: 'GE' },
  { label: 'Germany', value: 'DE' },
  { label: 'Ghana', value: 'GH' },
  { label: 'Gibraltar', value: 'GI' },
  { label: 'Greece', value: 'GR' },
  { label: 'Greenland', value: 'GL' },
  { label: 'Grenada', value: 'GD' },
  { label: 'Guadeloupe', value: 'GP' },
  { label: 'Guam', value: 'GU' },
  { label: 'Guatemala', value: 'GT' },
  { label: 'Guinea', value: 'GN' },
  { label: 'Guinea-Bissau', value: 'GW' },
  { label: 'Guyana', value: 'GY' },
  { label: 'Yemen', value: 'YE' },
  { label: 'Hong Kong', value: 'HK' },
  { label: 'Honduras', value: 'HN' },
  { label: 'Hungary', value: 'HU' },
  { label: 'Iceland', value: 'IS' },
  { label: 'India', value: 'IN' },
  { label: 'Indonesia', value: 'ID' },
  { label: 'Iran', value: 'IR' },
  { label: 'Iraq', value: 'IQ' },
  { label: 'Ireland', value: 'IE' },
  { label: 'Israel', value: 'IL' },
  { label: 'Italy', value: 'IT' },
  { label: 'Jamaica', value: 'JM' },
  { label: 'Japan', value: 'JP' },
  { label: 'Jordan', value: 'JO' },
  { label: 'Kazakhstan', value: 'KZ' },
  { label: 'Kenya', value: 'KE' },
  { label: 'Kiribati', value: 'KI' },
  { label: 'Kuwait', value: 'KW' },
  { label: 'Kyrgyzstan', value: 'KG' },
  { label: 'Laos', value: 'LA' },
  { label: 'Latvia', value: 'LV' },
  { label: 'Lebanon', value: 'LB' },
  { label: 'Lesotho', value: 'LS' },
  { label: 'Liberia', value: 'LR' },
  { label: 'Libya', value: 'LY' },
  { label: 'Liechtenstein', value: 'LI' },
  { label: 'Lithuania', value: 'LT' },
  { label: 'Luxembourg', value: 'LU' },
  { label: 'Macau', value: 'MO' },
  { label: 'Madagascar', value: 'MG' },
  { label: 'Malawi', value: 'MW' },
  { label: 'Malaysia', value: 'MY' },
  { label: 'Maldives', value: 'MV' },
  { label: 'Mali', value: 'ML' },
  { label: 'Malta', value: 'MT' },
  { label: 'Martinique', value: 'MQ' },
  { label: 'Mauritania', value: 'MR' },
  { label: 'Mauritius', value: 'MU' },
  { label: 'Mayotte', value: 'YT' },
  { label: 'Mexico', value: 'MX' },
  { label: 'Moldova', value: 'MD' },
  { label: 'Monaco', value: 'MC' },
  { label: 'Mongolia', value: 'MN' },
  { label: 'Montenegro', value: 'ME' },
  { label: 'Morocco', value: 'MA' },
  { label: 'Mozambique', value: 'MZ' },
  { label: 'Myanmar', value: 'MM' },
  { label: 'Namibia', value: 'NA' },
  { label: 'Nauru', value: 'NR' },
  { label: 'Nepal', value: 'NP' },
  { label: 'Netherlands', value: 'NL' },
  { label: 'New Caledonia', value: 'NC' },
  { label: 'New Zealand', value: 'NZ' },
  { label: 'Nicaragua', value: 'NI' },
  { label: 'Niger', value: 'NE' },
  { label: 'Nigeria', value: 'NG' },
  { label: 'North Macedonia', value: 'MK' },
  { label: 'Northern Ireland (United Kingdom)', value: 'XI' },
  { label: 'Northern Mariana Islands', value: 'MP' },
  { label: 'Norway', value: 'NO' },
  { label: 'Oman', value: 'OM' },
  { label: 'Pakistan', value: 'PK' },
  { label: 'Palau', value: 'PW' },
  { label: 'Palestine (West Bank-Gaza)', value: 'PS' },
  { label: 'Panama', value: 'PA' },
  { label: 'Papua New Guinea', value: 'PG' },
  { label: 'Paraguay', value: 'PY' },
  { label: 'Peru', value: 'PE' },
  { label: 'Philippines', value: 'PH' },
  { label: 'Poland', value: 'PL' },
  { label: 'Portugal', value: 'PT' },
  { label: 'Puerto Rico', value: 'PR' },
  { label: 'Qatar', value: 'QA' },
  { label: 'Republic Of Türkiye', value: 'TR' },
  { label: 'Reunion', value: 'RE' },
  { label: 'Romania', value: 'RO' },
  { label: 'Russian Federation', value: 'RU' },
  { label: 'Rwanda', value: 'RW' },
  { label: 'Saint Barthelemy', value: 'BL' },
  { label: 'Saint Martin (French Part)', value: 'MF' },
  { label: 'Saint Pierre And Miquelon', value: 'PM' },
  { label: 'Saint Vincent And The Grenadines', value: 'VC' },
  { label: 'Samoa', value: 'WS' },
  { label: 'San Marino', value: 'SM' },
  { label: 'Saudi Arabia', value: 'SA' },
  { label: 'Senegal', value: 'SN' },
  { label: 'Serbia', value: 'RS' },
  { label: 'Seychelles', value: 'SC' },
  { label: 'Singapore', value: 'SG' },
  { label: 'Slovak Republic', value: 'SK' },
  { label: 'Slovenia', value: 'SI' },
  { label: 'Solomon Islands', value: 'SB' },
  { label: 'Somalia', value: 'SO' },
  { label: 'South Africa', value: 'ZA' },
  { label: 'South Korea', value: 'KR' },
  { label: 'South Sudan', value: 'SS' },
  { label: 'Spain', value: 'ES' },
  { label: 'Sri Lanka', value: 'LK' },
  { label: 'Sudan', value: 'SD' },
  { label: 'Suriname', value: 'SR' },
  { label: 'Syria', value: 'SY' },
  { label: 'Sweden', value: 'SE' },
  { label: 'Switzerland', value: 'CH' },
  { label: 'Tajikistan', value: 'TJ' },
  { label: 'Taiwan', value: 'TW' },
  { label: 'Tanzania', value: 'TZ' },
  { label: 'Thailand', value: 'TH' },
  { label: 'Timor Leste', value: 'TL' },
  { label: 'Togo (The Togolese Republic)', value: 'TG' },
  { label: 'Trinidad And Tobago', value: 'TT' },
  { label: 'Tunisia', value: 'TN' },
  { label: 'Turkey', value: 'TR' },
  { label: 'Turkmenistan', value: 'TM' },
  { label: 'Tuvalu', value: 'TV' },
  { label: 'Ukraine', value: 'UA' },
  { label: 'United Arab Emirates', value: 'AE' },
  { label: 'United Kingdom', value: 'GB' },
  { label: 'Uruguay', value: 'UY' },
  { label: 'Uzbekistan', value: 'UZ' },
  { label: 'Vanuatu', value: 'VU' },
  { label: 'Venezuela', value: 'VE' },
  { label: 'Vietnam', value: 'VN' },
  { label: 'Wallis And Futuna', value: 'WF' },
  { label: 'Zambia', value: 'ZM' },
  { label: 'Zimbabwe', value: 'ZW' },
];

function openMarketoPopup() {
  if (!window.MktoForms2) {
    console.error('Marketo script not loaded');
    return;
  }

  MktoForms2.loadForm('//pages.app.com', '809-EOG-429', 2722, function (form) {
    form.onSuccess(function (values, followUpUrl) {
      sendForm.value = true;
      sendMessage();

      return false;
    });
  });
}

function arrayToAndString(arr) {
  if (arr.length === 0) return '';
  if (arr.length === 1) return 'Code entered in Line ' + arr[0];
  if (arr.length === 2) return 'Codes entered in Lines ' + arr[0] + ' and ' + arr[1];

  return 'Codes entered in Lines ' + arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
}

async function sendMessage() {
  const url = window.location.origin;

  disabledBtn.value = true;

  const fieldsToCheck = ['coi', 'province', 'coe', 'coo', 'hsNum', 'custUnitP'];

  const cleanedData = rowsData.value.filter((row) =>
    fieldsToCheck.some((key) => row[key]?.toString().trim() !== '')
  );

  //console.log(cleanedData);

  const payload = JSON.parse(JSON.stringify(cleanedData));

  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  };

  try {
    const response = await fetch(url + '/wp-json/calculator/v1/settings/', requestOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const answer = await response.text();
    console.log('Response from the server:', answer);
    resData = JSON.parse(answer);

    buttonClass.value = '';

    const errorLines = [];

    if (Array.isArray(resData)) {
      resData.forEach((item) => {
        if (Array.isArray(item)) {
          item.forEach((err) => {
            if (err?.errDesc) {
              const match = err.errDesc.match(/Transaction\s\[(\d+)\]/i);
              if (match && match[1]) {
                const lineNumber = parseInt(match[1], 10);
                if (!errorLines.includes(lineNumber)) {
                  rowsData.value[lineNumber - 1].errorHtsCode = true;
                  rowsData.value[lineNumber - 1].classError = true;
                  errorLines.push(lineNumber);
                }
              }
            }
          });
        }
      });
    }

    if (errorLines.length > 0) {
      viewPopup.value = false;

      setTimeout(() => {
        errorMessage.value = 'The HTS ' + arrayToAndString(errorLines) + ' may be incorrect';

        viewPopupError.value = true;

        buttonClass.value = '';
      }, 500);
    } else {
      const element = document.querySelector('.calculator-info-description');

      if (element) {
        element.classList.add('row-hidden');
      }

      disabledBtn.value = false;
      viewPopup.value = false;
      step2.value = true;
    }
  } catch (error) {
    console.log('Request error:', error.message);
    buttonClass.value = '';

    alert(error.message);
  }
}

async function sendMessage2() {
  const url = window.location.origin;

  disabledBtn.value = true;

  const fieldsToCheck = ['coi', 'province', 'coe', 'coo', 'hsNum', 'custUnitP'];

  const cleanedData = rowsData.value.filter((row) =>
    fieldsToCheck.some((key) => row[key]?.toString().trim() !== '')
  );

  const payload = JSON.parse(JSON.stringify(cleanedData));

  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  };

  try {
    const response = await fetch(url + '/wp-json/calculator/v1/settings/', requestOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const answer = await response.text();
    console.log('Response from the server:', answer);

    let resData;
    resData = JSON.parse(answer);
  } catch (e) {
    console.error('Invalid JSON:', e);

    buttonClass.value = '';
    disabledBtn.value = false;
    viewPopupError.value = true;

    //return;
  }

  if (!Array.isArray(resData)) {
    console.warn('resData is not an array');

    buttonClass.value = '';
    disabledBtn.value = true;
    viewPopupError.value = true;

    //return;
  }

  let textError = [];
  console.log(resData);

  resData.forEach((row, i) => {
    if (!Array.isArray(row)) {
      //  выделить первую строку
    }

    row.forEach((item, j) => {
      if (item?.errDesc) {
        rowsData.value[i].classError = true;
        textError.push(i + 1);
      }

      if (item?.errCode === '0006') {
        rowsData.value[i].errorHtsCode = true;
      }
    });
  });

  if (textError && textError.lenght > 0) {
    errorMessage.value =
      'The HS Codes entered in ' + arrayToAndString(textError) + ' may be incorrect';

    setTimeout(() => {
      viewPopupError.value = true;
      buttonClass.value = '';
      disabledBtn.value = false;
    }, 1000);
  } else {
    disabledBtn.value = false;
    viewPopup.value = false;
    step2.value = true;
    buttonClass.value = '';
  }
}

function checkData() {
  let error = false;

  let checkRowsData = rowsData.value.map(
    ({ cur, errorHtsCode, classError, reqId, ...rest }) => rest
  );

  const hasAnyFilled = checkRowsData.some((row) =>
    Object.values(row).some((val) => typeof val === 'string' && val.trim() !== '')
  );

  if (!hasAnyFilled) {
    rowsData.value[0].classError = true;
    rowsData.value[0].errorHtsCode = true;

    error = true;
    viewPopupError.value = true;

    return;
  }

  rowsData.value = rowsData.value.map((item) => {
    if (item.coi || item.coe || item.coo || item.hsNum || item.custUnitP) {
      if (
        item.hsNum === '' ||
        // || isNaN(Number(item.hsNum) )
        item.hsNum.length < 4 ||
        item.hsNum.length > 11
      ) {
        item.errorHtsCode = true;
        item.classError = true;
        error = true;
        viewPopupError.value = true;
      }

      if (!item.coi) {
        item.classError = true;
        error = true;
      } else {
        if (
          provinces.filter((el) => el.countryId === item.coi).length > 0 &&
          item.province === ''
        ) {
          item.classError = true;
          error = true;
        }
      }

      if (!item.coe) {
        item.classError = true;
        error = true;
      }

      if (!item.coo) {
        item.classError = true;
        error = true;
      }

      if (item.custUnitP === '') {
        item.classError = true;
        error = true;
      }

      if (item.coi && item.coe && item.coo && item.hsNum && item.custUnitP) {
        item.classError = false;
      }
    } else {
      item.classError = false;
    }

    return item;
  });

  if (!error) {
    buttonClass.value = ' button--loading';
    // live
    if (sendForm.value) {
      sendMessage();
    } else {
      viewPopup.value = true;
      openMarketoPopup();
    }

    // dev
    //step2.value = true;
  } else {
    disabledBtn.value = true;
  }
}

function updateWidth() {
  screenWidth.value = window.innerWidth;
  disabledBtn.value = false;
}

onMounted(() => {
  window.addEventListener('resize', updateWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth);
});

function updateCoe(index, value) {
  rowsData.value[index].coe = value;
  rowsData.value[index].coo = value;
}

function focusField(number, keyCoi = false) {
  disabledBtn.value = false;
  rowsData.value[number].errorHtsCode = false;

  rowsData.value = rowsData.value.map((item, index) => {
    if (index === number) {
      const allFilled = item.coi && item.coe && item.coo && item.hsNum && item.custUnitP;
      item.classError = !allFilled ? item.classError : false;

      if (keyCoi === true) {
        item.province = '';
      }
    }
    return item;
  });
}

function handlePaste(event, row) {
  event.preventDefault();

  const pastedText = (event.clipboardData || window.clipboardData).getData('text');

  const cleanedText = pastedText.replace(/[.,]/g, '');

  row.hsNum = cleanedText;
}

function preventDotComma(event) {
  if (event.key === '.' || event.key === ',') {
    event.preventDefault();
  }
}

function disableScroll(event) {
  event.target.blur();
}

function closePopup(event) {
  event.preventDefault();
  viewPopup.value = false;
  viewPopupError.value = false;
}

function formatCurrency(val) {
  const digits = String(val || '').replace(/\D/g, '');

  if (!digits) return '';

  const cents = digits.slice(-2).padStart(2, '0');
  const intPart = digits.slice(0, -2) || '0';

  return `${Number(intPart).toLocaleString('en-US')}.${cents}`;
}

function handleCurrencyInput(e, row) {
  const onlyDigits = e.target.value.replace(/\D/g, '');
  row.custUnitP = onlyDigits;
}

function customFilter(option, label, search) {
  if (!search) return true;
  return label.toLowerCase().startsWith(search.toLowerCase());
}
</script>

<template>
  <div class="table">
    <template v-if="step2">
      <ResultsTable :resData="resData" :rowsData="rowsData" :screenWidth="screenWidth" />
    </template>
    <template v-else>
      <div :class="'table-row-main ' + buttonClass">
        <div class="table-row-wrap">
          <div class="header" v-if="screenWidth > 800">
            <div class="table-row title">
              <div></div>
              <div>
                COI
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Country Of Import</span>
                </div>
              </div>
              <div>
                COE
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Country Of Export</span>
                </div>
              </div>
              <div>
                COO
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Country Of Origin</span>
                </div>
              </div>
              <div>
                HTS Code (no decimals)
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Harmonized Tariff Schedule Code</span>
                </div>
              </div>
              <div>
                FOB Value
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Free on Board value of shipment/ goods</span>
                </div>
              </div>
              <div>
                Currency of FOB Value
                <div class="parent-tooltip">
                  <ToolingIcon />
                  <span class="tooltip">Value in which duty is calculated off of</span>
                </div>
              </div>
            </div>
          </div>
          <div class="body">
            <div
              :class="{ 'table-row': !row.classError, 'table-row error': row.classError }"
              v-for="(row, n) in rowsData"
              :key="n"
            >
              <div class="number">
                <span>{{ n + 1 }}</span>
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>COI</strong></span>
                <VueSelect
                  v-model="row.coi"
                  :options="country"
                  placeholder="Select Country"
                  :class="{ invalid: row.coi === '' }"
                  @option-selected="(option) => focusField(n, true)"
                  :filter-by="customFilter"
                />
                <VueSelect
                  v-if="
                    row.coi && provinces.filter((item) => item.countryId === row.coi).length > 0
                  "
                  v-model="row.province"
                  :class="{ invalid: row.province === '' }"
                  :options="provinces.filter((item) => item.countryId === row.coi)"
                  placeholder="Select Province"
                  :filter-by="customFilter"
                  @option-selected="(option) => focusField(n)"
                />
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>COE</strong></span>
                <VueSelect
                  v-model="row.coe"
                  :options="country"
                  placeholder="Select Country"
                  :class="{ invalid: row.coe === '' }"
                  @change="updateCoe(n, row.coe)"
                  :filter-by="customFilter"
                  @option-selected="(option) => updateCoe(n, option.value)"
                />
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>COO</strong></span>
                <VueSelect
                  v-model="row.coo"
                  :options="country"
                  placeholder="Select Country"
                  :class="{ invalid: row.coo === '' }"
                  @option-selected="(option) => focusField(n)"
                />
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>HTS Code (no decimals)</strong></span>
                <input
                  type="text"
                  :class="{ invalid: row.errorHtsCode }"
                  v-model="row.hsNum"
                  placeholder="Enter HTS Number"
                  @focus="focusField(n)"
                  @wheel="disableScroll"
                  @keydown="preventDotComma"
                  @paste="handlePaste($event, row)"
                />
                <span class="error" v-if="row.errorHtsCode">Invalid HTS Number</span>
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>FOB Value</strong></span>
                <input
                  :class="{ invalid: row.custUnitP === '' }"
                  type="text"
                  :value="formatCurrency(row.custUnitP)"
                  @input="(e) => handleCurrencyInput(e, row)"
                  placeholder="Enter Value"
                  @focus="focusField(n)"
                />
              </div>
              <div>
                <span v-if="screenWidth <= 800"><strong>Currency</strong></span>
                <VueSelect v-model="row.cur" :options="currency" placeholder="" />
              </div>
            </div>
          </div>
        </div>
        <div class="table-row-bottom">
          <div class="button-row" v-if="countRows < 10">
            <button class="table-button" @click="addExtraRows" :disabled="disabledBtn">
              Add Additional Item <spam>+</spam>
            </button>
          </div>

          <FooterBanner v-else />

          <div class="form-button-row">
            <button
              :class="'form-button btn-3' + buttonClass"
              @click="checkData"
              :disabled="disabledBtn"
            >
              <span>Calculate tariffs</span>
              <div class="loading-bounce">
                <div class="loading-bounce__dot" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </template>
    <PopupItem v-if="viewPopup" v-model:viewPopup="viewPopup" v-model:buttonClass="buttonClass">
      <h2>One More Step!</h2>
      <p>Please enter your email to view your tariff results.</p>
      <form id="mktoForm_2722"></form>
    </PopupItem>

    <PopupItem v-if="viewPopupError" v-model:viewPopup="viewPopupError">
      <div class="error-text">
        <h2>Invalid HTS Code</h2>
        <p style="color: #e60909; font-weight: 500" v-html="errorMessage" v-if="errorMessage"></p>
        <p>Please review and correct your entries to continue.</p>
        <p>If needed, you can look up the correct codes below.</p>
        <a class="btn" href="#" @click="closePopup">Review Entries</a>
        <a class="link" href="https://hts.usitc.gov/" target="_blank"
          >Look Up HTS Code
          <IconLink />
        </a>
      </div>
    </PopupItem>
  </div>
</template>

<style scoped>
#marketo-popup {
  .error-text {
    h2 {
      color: #000;
      text-align: center;
      font-family: 'Graphik', sans-sarif;
      font-size: 28px;
      font-style: normal;
      font-weight: 500;
      line-height: 135%;
      padding-bottom: 5px;
    }

    a.btn {
      display: flex;
      color: #fff !important;
      width: 100%;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
      background: #282828;
      transition-duration: 0.4;
      padding: 15px 30px;
      font-family: 'Graphik', sans-serif;
      font-size: 15px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      margin: 20px 0;
      height: 48px;

      &:hover {
        opacity: 0.8;
      }
    }

    a.link {
      color: #282828;
      font-family: 'Graphik', sans-serif;
      font-size: 15px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      transition-duration: 0.4s;
      background-color: transparent;
      display: flex;
      justify-content: center;
      gap: 10px;
      align-items: center;

      &:hover {
        background-color: transparent;
      }
    }

    p {
      color: #282828;
      font-family: 'Graphik', sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 400;
      line-height: 155%;
      padding-top: 0;
      padding-bottom: 0;
      margin-bottom: 0;
    }

    p.font-red {
      color: #e60909;
    }

    p:nth-child(4) {
      padding-top: 40px;
    }

    .input-container {
      min-width: 50px;
    }
  }
}

.form-button {
  color: #fff;
  font-family: 'Graphik', sans-serif;
  font-size: 15px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  border-radius: 3px;
  background: #282828;
  display: flex;
  padding: 15px 30px;
  justify-content: center;
  align-items: center;
  max-width: 185px;
  width: 100%;
  height: 48px;
  cursor: pointer;
  transition-duration: 0.4s;

  @media (max-width: 767px) {
    max-width: 100%;
  }

  &.button--loading {
    color: transparent;
    position: relative;
    background-color: rgba(0, 0, 0, 0.6);
    cursor: not-allowed;
  }

  &:hover {
    opacity: 0.8 !important;
  }

  &:disabled {
    opacity: 0.8;
    cursor: not-allowed;
  }
}

.header,
.body {
  .table-row {
    grid-template-columns:
      minmax(50px, 0.1fr)
      minmax(100px, 2fr)
      minmax(100px, 2fr)
      minmax(100px, 2fr)
      minmax(120px, 2.5fr)
      minmax(80px, 1.5fr)
      minmax(60px, 1.2fr);
  }
}

span.error {
  color: red;
  font-weight: 700;
  padding-top: 5px;
}

.table-row.error {
  input.invalid {
    border-color: red !important;
  }

  .vue-select.invalid {
    .control {
      border-color: red !important;

      &.focused {
        border-color: transparent !important;
      }
    }
  }

  .number {
    span {
      border-color: red !important;
    }
  }
}

.table-button {
  border-radius: 3px;
  border: 2px solid #ebebeb;
  background: #f8f8f8;
  display: flex;
  height: 48px;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  cursor: pointer;
  min-width: 100%;
  white-space: nowrap;
  font-family: 'Graphik', sans-serif;
  color: #282828;
  font-size: 15px;
  font-style: normal;
  font-weight: 500;
  line-height: 0.1;
  padding-top: 0;
  padding-bottom: 0;
  transition-duration: 0.4s;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.8;
  }

  &:hover {
    background-color: transparent;
  }
}

.table {
  display: flex;
  max-width: 1460px;
  width: 100%;
  padding: 40px;
  flex-direction: column;
  align-items: flex-end;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.1);
  margin: auto;
}

input {
  border-radius: 3px;
  border: 1px solid #ccc;
  background: #fff;
  padding: 10px 12px;
  color: #282828;
  font-family: 'Graphik', sans-sarif;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 160%;
  max-width: 100%;
  width: 100%;
  /* 25.6px */
}

.header {
  @media (max-width: 800px) {
    display: none;
  }
}

input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type='number'] {
  -moz-appearance: textfield;
}

#app .table {
  padding: 40px;

  @media (max-width: 1400px) {
    padding: 20px;
  }
  @media (max-width: 767px) {
    padding: 30px;
  }
}
#app .table .table-row-main {
  width: 100%;
}
#app .table .table-row-main .table-row-wrap {
  overflow-x: hidden;
  overflow-y: hidden;
  padding: 80px 0;
  margin: -80px 0;
  margin-right: -50px;
  padding-right: 50px;
}
#app .table .table-row-main .table-row-wrap .header .table-row,
#app .table .table-row-main .table-row-wrap .body .table-row {
  @media (max-width: 1440px) {
    gap: 5px;
  }

  @media (max-width: 800px) {
    gap: 20px;
  }
}
#app .table .body {
  font-family: 'Graphik', sans-serif;
}
#app .table > .header > .title > div {
  font-weight: 500;
  font-size: 16px;
  gap: 7px;
  line-height: 1.2 !important;
}
#app .table > .header > .title > div .parent-tooltip {
  top: 2px;
}

#app .table .body .table-row {
  padding-bottom: 14px;
  padding-top: 13px;
  @media (max-width: 800px) {
    padding-bottom: 25px;
    padding-top: 25px;
  }
}
#app .vue-select .value-container {
  padding: 10px 11px;
}
#app .table .number span {
  @media (min-width: 801px) {
    margin-top: 8px !important;
  }
}
#app .form-button {
  height: 50px;
  max-width: 177px;
  padding: 15px 19px;
}

#app span.error {
  color: #e60909;
  font-size: 14px;
  font-weight: 500;
  line-height: 150%;
  padding-left: 20px;
  position: relative;
  &::before {
    content: '';
    width: 17px;
    height: 15px;
    position: absolute;
    top: 8px;
    left: 0;
    background: url('/wp-content/themes/app/img/сalculator-error-field.svg') 50% 130% / contain
      no-repeat;
  }
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}

.table-row-main {
  &.button--loading {
    .table-row > div {
      height: 50px;
      width: 100%;
      background: #eee;
      margin: 4px 0;
      border-radius: 4px;
      animation: pulse 1.5s ease-in-out infinite;
      color: transparent;

      * {
        opacity: 0;
      }
    }
  }
}
</style>
