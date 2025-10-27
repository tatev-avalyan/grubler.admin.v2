<template>
  <div class="qr-codes">
    <div class="qr-container">
      <div class="q-py-xl">
        <div class="download-or-print float-right">
          <q-btn
            id="download-pdf"
            @click="generatePDF()"
            class=" bg-primary text-white q-mr-md"
            >Download as PDF</q-btn
          >
          <q-btn id="Print" @click="printHtml()" class="text-white bg-secondary"
            >Print</q-btn
          >
        </div>
      </div>
      <div id="generated-qrs"></div>

      <div class="menu" :style="{ width: getPercent().width }">
        <div class="card text-center">
          <div class="row qr-card-header">
            <div
              class="col-lg-9 qr-col-9"
              :style="{ fontSize: getPercent().fontSize }"
            >
              CONTACTLESS VISUAL MENU ORDER + PAY
            </div>
            <div
              class="col-lg-3 qr-table-number"
              :style="{ fontSize: getPercent().fontSize }"
            >
              TABLE <br /><span class="table-number"></span>
            </div>
          </div>
          <div
            class="card-body"
            :style="{ padding: getPercent().cardBodyPadding }"
          >
            <b
              class="qr-restaurant-name"
              :style="{ fontSize: getPercent().titleFontSize }"
            ></b>
            <br />
            <span :style="{ fontSize: getPercent().fontSize }">
              1. Scan this QR code
              <br />
              2. Order and Pay
            </span>
            <div class="qr-img"></div>
            <span :style="{ fontSize: getPercent().poweredtextFontSize }"
              >Powered by Grubler.com</span
            >
          </div>
          <div class="row qr-card-footer">
            <div class="col-lg-3 qr-col-3">
              <img src="@/assets/logo.png" class="logo w-100" />
            </div>

            <div
              class="col-lg-9 qr-col-9"
              :style="{ padding: getPercent().margin }"
            >
              <span
                class="qr-payment-title"
                :style="{ fontSize: getPercent().poweredtextFontSize }"
                >Accepted Payment Methods</span
              >
              <div
                class="payment-icons"
                :style="{
                  marginTop: getPercent().margin,
                  marginBottom: getPercent().margin
                }"
              >
                <img src="@/assets/payments.png" class="w-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { printHtml, generatePDF } from "./qrGenerator";
export default {
  data() {
    return {
      printHtml: printHtml,
      generatePDF: generatePDF
    };
  },
  created() {},
  methods: {
    getPercent() {
      const percent = 100 / this.$route.params.perpage;

      const styles =
        this.$route.params.type == 1
          ? {
              fontSize: (40 * percent) / 100 + "pt",
              titleFontSize: (48 * percent) / 100 + "pt",
              poweredtextFontSize: (36 * percent) / 100 + "pt",
              width: (this.$route.params.perpage > 4 ? 25 : percent) + "%",
              margin: (20 * percent) / 100 + "px",
              cardBodyPadding: (1.25 * percent) / 100 + "rem"
            }
          : {
              fontSize: 20 + "pt",
              titleFontSize: 24 + "pt",
              poweredtextFontSize: 18 + "pt",
              width: 50 + "%",
              margin: 10 + "px",
              cardBodyPadding: 1.25 + "rem"
            };
      return styles;
    }
  }
};
</script>
