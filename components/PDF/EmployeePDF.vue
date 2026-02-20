<template>
  <div></div>
</template>

<script setup>
import moment from "moment";
import { ref, reactive, onMounted } from "vue";
import { useNuxtApp } from "#app";
const { $pdfMake, $helpers } = useNuxtApp();

const props = defineProps({
  print: {
    type: Boolean,
    required: true,
  },
  item: {
    type: Object,
    required: true,
  },
});
onMounted(() => {
  if (props.print) {
    // console.log("Print prop changed:", props.print);
    if (!$helpers.isEmpty(props.item)) {
      generatePdf(props.item);
      // generatePdf(props.item);
    }
  }
});


const emmit = defineEmits(["close-print"]);

//*** contents */
const generatePdf = (data) => {
  console.log("Generating PDF...");
  const docDefinition = {
    pageMargins: [30, 25, 40, 25],
    content: [
      ...headerPageOne(),
      ...mainPageOne(data),
    ],
    styles: {
      header: {
			bold: true,
			alignment: 'center',
      margin: [0, 5, 0, 5]

		}
    },
    defaultStyle: {
      font: "khmerOs",
      bold: true,
      fontSize: 9,
    },
  };
  $pdfMake.createPdf(docDefinition).open();
  emmit("close-print");
};
// Page One
const headerPageOne = () => {
  return [
    {
      columns: [
        {
          text: [
            { text: "ក្រសួងមហាផ្ទៃ \n", fontSize: 13, font: "moul" },
            { text: "អគ្គនាយកដ្ឋានរដ្ឋបាល \n", fontSize: 13, font: "moul" },
            { text: "នាយកដ្ឋានរដ្ឋបាលសរុប\n", fontSize: 10 },
          ],
          alignment: "center",
          margin: [0, 30, 0, 0],
        },
        {
          type: "none",
          ol: [
            { text: "ព្រះរាជាណាចក្រកម្ពុជា", fontSize: 14, font: "moul" },
            { text: `ជាតិ សាសនា ព្រះមហាក្សត្រ`, fontSize: 12 },
            "                    ",
            "                    ",
            "                    ",
            { text: "ជីវប្រវត្តិមន្រ្តីរាជការ", fontSize: 13, font: "moul" },
            { text: "ris", fontSize: 13, font: 'tacteing'},
          ],
          alignment: "center",
          margin: [0, 10, 0, 0], // Adjust the margin to position the text inside the rectangle
        },
        {
          stack: [
            {
              canvas: [
                {
                  type: "rect",
                  x: 0,
                  y: 0,
                  w: 100,
                  h: 120,
                  r: 10, // radius of rounded corners
                  lineColor: "black",
                  lineWidth: 1,
                },
              ],
              width: 100,
              height: 120,
              alignment: "right",
              margin: [0, 0, 0, 0],
            },
            {
              text: [
                { text: "រូបថតថ្មី \n", fontSize: 10 },
                { text: "4*6", fontSize: 10 },
              ],
              alignment: "center",
              width: 100,
              margin: [70, -78, 0, 0], // Adjust the margin to position the text inside the rectangle
            },
          ],
          margin: [0, 13, 0, 0], // Add margin to separate from other content if needed
        },
      ],
    },
  ];
};


const mainPageOne = (data) => {
  const padding = [0, 0, 0, 0];
  const paddingColumn = [7, 7, 7, 7];
  const emptyrows = () => {
    return applyFontDetection([
      { text: "test", margin: paddingColumn },
      { text: "test", margin: paddingColumn },
      { text: "test", margin: paddingColumn },
      { text: "test", margin: paddingColumn },
      { text: "test", margin: paddingColumn },
      { text: "test", margin: paddingColumn },
    ]);
  };

  return [
    // I
    {
      stack: [
        {
          text: "ក- ពត៏មានផ្ទាល់ខ្លួន",
          fontSize: 10,
          font: "moul",
          margin: [50, 20, 0, 0],
        },
        {
          type: "none",
          ol: [
            {
              text: applyFontDetection([
                { text: "- នាមត្រកូល និងនាមខ្លួន ", fontSize: 10 },
                { text: ` ${data.info_persional.full_name} `, fontSize: 10, },
                { text: " អក្សរឡាតាំង ", fontSize: 10 },
                { text: ` ${data.info_persional.eng_name} `, fontSize: 10 },
                { text: " ប្រុស", fontSize: 10 },
                { text: " ស្រី", fontSize: 10 },
              ]),
            },
            {
              text: applyFontDetection([
                { text: "- ថ្ងៃខែឆ្នាំកំណើត  : កើតថ្ងៃទី", fontSize: 10 },
                { text: "  04  ", fontSize: 10 },
                { text: "ខែ", fontSize: 10 },
                { text: " សីហា ", fontSize: 10 },
                { text: "  ឆ្នំា  ", fontSize: 10 },
                { text: "  ២០២២  ", fontSize: 10 },
                { text: "ជនជាតិ", fontSize: 10 },
                { text: "  ខ្មែរ  ", fontSize: 10 },
                { text: "សញ្ជាតិ", fontSize: 10 },
                { text: "  ខ្មែរ  ", fontSize: 10 },
              ]),
            },
            {
              text: applyFontDetection([
                { text: "- ទីកន្លែងកំណេីត :  ", fontSize: 10 },
                { text: "test", fontSize: 10 },
              ]),
            },
            {
              text: applyFontDetection([
                {
                  text: "- អាសយដ្ឋានអចិន្រ្តៃយ៍បច្ចុប្បន្ន :  ",
                  fontSize: 10,
                },
                {
                  text: "test",
                  fontSize: 10,
                },
              ]),
            },
            {
              text: applyFontDetection([
                { text: "- លេខទូរស័ព្ទ : ", fontSize: 10 },
                {
                  text: `${convertToKhNumber(data.info_persional.num_phone)}`,
                  fontSize: 10,
                },
              ]),
            },
          ],
          alignment: "left",
          margin: [0, 8, 0, 0], // Adjust the margin to position the text inside the rectangle
        },
      ],
    },

    {
      columns: [
        {
          stack: [
            {
              canvas: [
                {
                  type: "rect",
                  x: 0,
                  y: 0,
                  w: 170,
                  h: 60,
                  r: 10,
                  lineColor: "black",
                  lineWidth: 1,
                },
              ],
              margin: [9, 0, 0, 10],
            },
            {
              type: "none",
              ol: [
                {
                  text: "លេខសំគាល់ចំនួនមន្រ្តីរាជការ",
                  fontSize: 10,
                },
                {
                  text: `${convertToKhNumber(
                    data.info_persional.id_num_civil_serv
                  )}`,
                  alignment: "left",
                  width: 100,
                  fontSize: 10,
                  margin: [55, 0, 0, -15],
                },
                {
                  text: "លេខ: .................................",
                  fontSize: 10,
                },
              ],
              alignment: "center",
              width: 100,
              margin: [2, -58, 0, 0],
            },
          ],
        },
        {
          stack: [
            {
              canvas: [
                {
                  type: "rect",
                  x: 0,
                  y: 0,
                  w: 170,
                  h: 60,
                  r: 10,
                  lineColor: "black",
                  lineWidth: 1,
                },
              ],
              margin: [9, 0, 0, 10],
            },
            {
              type: "none",
              ol: [
                {
                  text: "អត្តសញាណប័ណ្ណមន្រ្តីរាជការ",
                  fontSize: 10,
                },
                {
                  text: `${convertToKhNumber(
                    data.info_persional.id_card_civil_serv
                  )}`,
                  alignment: "left",
                  width: 100,
                  fontSize: 10,
                  margin: [55, 0, 0, -15],
                },
                {
                  text: "លេខ: .................................",
                  fontSize: 10,
                },
              ],
              alignment: "center",
              width: 100,
              margin: [2, -58, 0, 0], // Adjust the margin to position the text inside the rectangle
            },
          ],
        },
        {
          stack: [
            {
              canvas: [
                {
                  type: "rect",
                  x: 0,
                  y: 0,
                  w: 170,
                  h: 60,
                  r: 10,
                  lineColor: "black",
                  lineWidth: 1,
                },
              ],
              margin: [9, 0, 0, 10],
            },
            {
              type: "none",
              ol: [
                {
                  text: "អត្តសញាណប័ណ្ណសញ្ជាតិខ្មែរ",
                  fontSize: 10,
                },
                {
                  text: `${convertToKhNumber(
                    data.info_persional.identity_card
                  )}`,
                  alignment: "left",
                  width: 100,
                  fontSize: 10,
                  margin: [55, 0, 0, -15],
                },
                {
                  text: "លេខ: .................................",
                  fontSize: 10,
                },
              ],
              alignment: "center",
              width: 100,
              margin: [2, -58, 0, 0], // Adjust the margin to position the text inside the rectangle
            },
          ],
        },
      ],
      margin: [-5, 10, 0, 10],
    },
    // II
    {
      text: "ខ- កម្រិតវប្បធម៏ទូទៅ ការបណ្តុះបណ្តាលមុខវិជ្ជាជីវះ និង ការបណ្តុះបណ្តាលបន្ត",
      fontSize: 10,
      font: "moul",
      alignment: "center",
      margin: [0, 10, 0, 0],
    },
    {
      style: "tableExample",
      color: "#444",
      table: {
        widths: [80, 50, 80, 80, 90, 90],
        headerRows: 2,
        body: [
          [
            {
              text: "វគ្គ ឬ កម្រិត \n សិក្សា",
              style: 'header',
            },
            { text: "ប្រទេស", style: 'header' },
            {
              text: "គ្រឹះស្ថានសិក្សា\n បណ្តុះបណ្តាល\n (ទីកន្លែងសិក្សា)",
              style: 'header',
            },
            {
              text: "សញ្ញាបត្រដែល\n ទទួលបាន",
              style: 'header',
            },
            {
              text: "ថ្ងៃខែឆ្នាំ\n ចូលសិក្សា",
              style: 'header',
            },
            {
              text: "ថ្ងៃខែឆ្នាំ\n បញ្ចប់ការសិក្សា",
              style: 'header',
            },
          ],
          [
            {
              text: "- កម្រិតវប្បធម៏ទូទៅ(បំពេញយកចុងក្រោយ)",
              colSpan: 6,
              alignment: "left",
              margin: padding,
            },
            {},
            {},
            {},
            {},
            {},
          ],
          [...emptyrows()],
          [
            {
              text: "- កម្រិតបណ្ដុះបណ្ដាលមុខវិជ្ជាជីវះមូលដ្ឋាន និងក្រោយមូលដ្ឋាន",
              colSpan: 6,
              alignment: "left",
              margin: padding,
            },
            {},
            {},
            {},
            {},
            {},
          ],
          [...emptyrows()],
          [...emptyrows()],

          [...emptyrows()],
          [
            {
              text: "- ចំណេះដឹងភាសាបរទេស",
              colSpan: 6,
              alignment: "left",
              margin: padding,
            },
            {},
            {},
            {},
            {},
            {},
          ],
          [...emptyrows()],
          [...emptyrows()],
          [
            {
              text: "- វគ្គបណ្ដុះបណ្ដាល និង វគ្គសិក្សាកំពុងបន្ត (បំពេញវគ្គសិក្សាដែលថ្មីៗ សំខាន់ៗ និង ចាំបាច់)",
              colSpan: 6,
              alignment: "left",
              margin: padding,
            },
            {},
            {},
            {},
            {},
            {},
          ],
          [...emptyrows()],
          [...emptyrows()],
          [...emptyrows()],
        ],
      },

      // គ
      margin: [5, 10, 0, 0],
    },

    // III
    {
      stack: [
        {
          text: "គ- ប្រវត្តិការងារ",
          fontSize: 10,
          font: "moul",
          margin: [50, 20, 0, 0],
        },
        {
          type: "none",
          ol: [
            {
              text: [
                {
                  text: "- ថ្ងៃចូលបម្រើការងារក្នុងក្របខ័ណ្ឌរដ្ឋ: ",
                  fontSize: 10,
                },
                {
                  text: `${khmerFullDateConvert(data.exp_history_work.work_history.date_into_state)}`,
                  fontSize: 10
                },
              ],
            },
            {
              text: applyFontDetection([
                { text: "- ថ្ងៃចូលកាន់មុខតំណែងបច្ចុប្បន្ន: ", fontSize: 10 },
                { text:  `${khmerFullDateConvert(data.exp_history_work.work_history.date_curr_appointment)}`,
                fontSize: 10 }
              ]),
            },
            {
              text: applyFontDetection([
                {
                  text: "- មុខតំណែងបច្ចុប្បន្ន: ",
                },
                {
                  text: `${data.exp_history_work.work_history.curr_position}`,
                },
              ]),
              fontSize: 10,
            },
            {
              text: applyFontDetection([
                {
                  text: "- អង្គភាព: ",
                },
                {
                  text: `${data.exp_history_work.work_history.organization}`,
                },
              ]),
              fontSize: 10,
            },

            {
              text: applyFontDetection([
                {
                  text: "- ប្រភេទក្របខ័ណ្ឌ: ",
                },
                {
                  text: `${data.exp_history_work.work_history.type_framework}`,
                },
              ]),
              fontSize: 10,
            },
          ],
          alignment: "left",
          margin: [0, 10, 0, 10], // Adjust the margin to position the text inside the rectangle
        },
        //
        {
          style: "tableExample",
          color: "#444",
          table: {
            widths: [100, 100, 145, 145],
            body: [
              [
                {
                  text: "ថ្ងៃចូល \n បម្រើការងារ",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "ថ្ងៃខែឆ្នាំ\n បញ្ចប់ការងារ",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "មុខតំណែង",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "ក្រសួង ស្ថាប័ន អង្គភាព",
                  alignment: "center",
                  margin: padding,
                },
              ],
              [
                {
                  text: "- បទពិសោធន៍ការងារជាមួយក្រសួងមហាផ្ទៃ",
                  colSpan: 4,
                  alignment: "left",
                  margin: padding,
                },
                {},
                {},
                {},
              ],
              ...expHistoryWork("exp_work_ministry", data.exp_history_work),
              [
                {
                  text: "- បទពិសោធន៍ការងារជាមួយវិស័យរដ្ឋផ្សេងៗ",
                  colSpan: 4,
                  alignment: "left",
                  margin: padding,
                },
                {},
                {},
                {},
              ],
              ...expHistoryWork("any_exp_history_work", data.exp_history_work),
              [
                {
                  text: "- បទពិសោធន៍ការងារជាមួយវិស័យឯកជន ឬ អង្គការក្រៅរដ្ឋាភិបាលនានា",
                  colSpan: 4,
                  alignment: "left",
                  margin: padding,
                },
                {},
                {},
                {},
              ],
              ...expHistoryWork("work_privatesector", data.exp_history_work),
            ],
          },
        },
        {
          text: "ឃ- ការសរសើរជូនរង្វាន់ ឬ ការដាក់វិន័យ ",
          fontSize: 10,
          font: "moul",
          margin: [30, 20, 0, 0],
        },
        {
          style: "tableExample",
          color: "#444",
          table: {
            widths: [80, 80, 80, 80, 160],
            body: [
              [
                {
                  text: "- ការសរសើរជូនរង្វាន់ -១",
                  colSpan: 5,
                  alignment: "left",
                  margin: padding,
                },
                {},
                {},
                {},
                {},
              ],
              [
                {
                  text: "ឯកសារបញ្ជាក់",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "កាលបរិច្ឆេទ",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "ក្រសួង ស្ថាប័ន",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "រូបភាព",
                  alignment: "center",
                  margin: padding,
                },
                {
                  text: "ខ្លឹមសារ",
                  alignment: "center",
                  margin: padding,
                },
              ],
              ...awardPraiseDiscipline("award_praise", data.exp_history_work),
              [
                {
                  text: "- ការដាក់វិន័យ -២",
                  colSpan: 5,
                  alignment: "left",
                  margin: padding,
                },
                {},
                {},
                {},
                {},
              ],
              ...awardPraiseDiscipline("discipline", data.exp_history_work),
              // [
              //   { text: "..................", margin: paddingColumn },
              //   { text: "......./......../......", margin: paddingColumn },
              //   { text: "................", margin: paddingColumn },
              //   { text: ".................", margin: paddingColumn },
              //   {
              //     text: "................................................",
              //     margin: paddingColumn,
              //   },
              // ],
            ],
          },
        },
        {
          text: "ង- ពត៏មានគ្រួសារ",
          fontSize: 10,
          font: "moul",
          margin: [20, 10, 0, 0],
        },
        {
          type: "none",
          ol: [
            {
              text: applyFontDetection([
                { text: "- មុខរបរ: "},
                { text: `${data.info_family.father.job}`},
                {text: " ថ្ងៃខែឆ្នាំកំណើត:  "},
                {
                  text: `${khmerOnlyFullDate(data.info_family.father.dob)}`,
                },
                {
                  text: " ស្លាប់់:  រស់:   "
                },
                {
                  text: " ឪពុកបង្កើតឈ្មោះ:  "
                },
                {
                  text: `${data.info_family.father.name}`
                },
                {
                  text: "\n - ស្រុកកំណើត: "
                },
                {
                  text: `ភូមិ ${data.info_family.father.village}, ឃុំ ${data.info_family.father.commune}, ស្រុក ${data.info_family.father.district}, ខេត្ត ${data.info_family.father.province}`,
                },
              ]),
              fontSize: 10
            },
            {
              text: applyFontDetection([
                { text: "- មុខរបរ: "},
                { text: `${data.info_family.mother.job}`},
                {text: " ថ្ងៃខែឆ្នាំកំណើត:  "},
                {
                  text: `${khmerOnlyFullDate(data.info_family.mother.dob)}`,
                },
                {
                  text: " ស្លាប់់:  រស់:   "
                },
                {
                  text: " ឪពុកបង្កើតឈ្មោះ:  "
                },
                {
                  text: `${data.info_family.mother.name}`
                },
                {
                  text: "\n - ស្រុកកំណើត: "
                },
                {
                  text: `ភូមិ ${data.info_family.mother.village}, ឃុំ ${data.info_family.mother.commune}, ស្រុក ${data.info_family.mother.district}, ខេត្ត ${data.info_family.mother.province}`,
                },
              ]),
              fontSize: 10
            },
            {
              text: "- ឈ្មោះ ភេទ មុខរបរ និងអាសយដ្ឋានបច្ចុប្បន្ន (អ្នកដឹងឭ មួយ ឬ ពីរនាក់)",
              fontSize: 10,
            },
            {
              text: "- ឈ្មោះ ",
              fontSize: 10,
              margin: [20, 0, 0, 0]
            },
            {
              text: "សុទ្ធតែពិតប្រាកដទាំងអស់។ សូមធានាអះអាងចំពោះមុខច្បាប់ថា សេចក្តីរាយការណ៍ក្នងជីវប្រវត្តិរូបមន្រ្តីរាជការនេះ ",
              fontSize: 10,
              margin: [20, 0, 0, 0]
            },
          ],
          alignment: "left",
          margin: [0, 8, 0, 0], // Adjust the margin to position the text inside the rectangle
        },
        {
          text: "២៥៦៧ .ស.បញ្ចស័ក ព ខែ ឆ្នាំថោះ ថ្ងៃ ",
          fontSize: 11,
          alignment: "right",
          margin: [0, 10, 0, 0],
        },
        {
          columns: [
            {
              text: [
                {
                  text: "បានឃើញ និងបញ្ជាក់ថា\n",
                  fontSize: 11,
                  font: "moul",
                  alignment: "center",
                },
                {
                  text: "ហត្ថលេខាខាងស្តាំនេះ ពិតជារបស់ឈ្មោះ\n",
                  fontSize: 11,
                  alignment: "center",
                },
                {
                  text: "លោកស្រី       fdsf        ពិតប្រាកដមែន។/លោក\n",
                  fontSize: 11,
                  alignment: "center",
                  font: "moul",
                },
                {
                  text: "២៥៦៧.ស.បញ្ចស័ក ព ឆ្នាំ        ខែ        ថ្ងៃ\n",
                  fontSize: 11,
                  alignment: "center",
                },
                {
                  text: "ឆ្នាំ ២០៤        ខែ        ថ្ងៃទី រាជាធានីភ្នំពេញ\n",
                  fontSize: 11,
                  alignment: "center",
                },
                {
                  text: "ប្រធានអង្គភាព",
                  fontSize: 11,
                  font: "moul",
                  alignment: "center",
                },
              ],
            },
            [
              {
                text: "ខែ ឆ្នាំ ថ្ងៃទី     រាជធានីភ្នំពេញ ",
                fontSize: 11,
                alignment: "right",
              },
              {
                text: "\nហត្ថលេខា និងឈ្មោះសាមីខ្លួន",
                fontSize: 11,
                font: "moul",
                alignment: "center",
              },
            ],
          ],
        },
      ],
    },
  ];
};

const detectFont = (text) => {
  let lang = "ENG";

  if (/[A-Za-z0-9]/g.test(text)) {
    lang = "ENG";
  } else {
    lang = "KH";
  }
  return lang;
};

const applyFontDetection = (texts) => {
  return texts.map((text) => {
    const lang = detectFont(text.text);
    const font =
      lang === "ENG" ? "publicSan" : text.font === "moul" ? "moul" : "khmerOs";
    return { ...text, font: font };
  });
};

// work experience history
const expHistoryWork = (type, items) => {
  let row = [];

  let data;
  switch (type) {
    case "exp_work_ministry":
      data = items.exp_work_ministry;
      
      
      ;
    case "any_exp_history_work":
      data = items.any_exp_history_work;
      
      
      ;
    case "work_privatesector":
      data = items.work_privatesector;
      
      
      ;
    default:
      data = [];
  }

  for (let obj of data) {
    row.push(
      applyFontDetection([
        { text: `${obj.date[0]}`, margin: [7, 7, 7, 7] },
        { text: `${obj.date[1]}`, margin: [7, 7, 7, 7] },
        { text: `${obj.position}`, margin: [7, 7, 7, 7] },
        { text: `${obj.organization}`, margin: [7, 7, 7, 7] },
      ])
    );
  }
  return row;
};

// award_praise discipline
const awardPraiseDiscipline = (type, items) =>{
let row = [];
let data;
switch (type) {
  case "award_praise":
    data = items.award_praise;
    
    
    ;
  case "discipline":
    data = items.discipline;
    
    
    ;
  default:
    data = [];
}

for (let obj of data) {
  row.push(
    applyFontDetection([
      { text: ``, margin: [7, 7, 7, 7] },
      { text: `${obj.date}`, margin: [7, 7, 7, 7] },
      { text: `${obj.ministry_of_inst}`, margin: [7, 7, 7, 7] },
      { text: ``, margin: [7, 7, 7, 7] },
      { text: `${obj.desc}`, margin: [7, 7, 7, 7] },
    ])
  );
}
return row;
}
//**Functions */

// convert to khmer number
const convertToKhNumber = (num) => {
  var i = num.length;
  var str = "";
  while (i--) {
    str = getKhmerNumber(num.charAt(i)) + str;
  }
  return str;
};
const getKhmerNumber = (num) => {
  let str = "";
  switch (num) {
    case "0":
      str = "០";
      
      
      ;
    case "1":
      str = "១";
      
      
      ;
    case "2":
      str = "២";
      
      
      ;
    case "3":
      str = "៣";
      
      
      ;
    case "4":
      str = "៤";
      
      
      ;
    case "5":
      str = "៥";
      
      
      ;
    case "6":
      str = "៦";
      
      
      ;
    case "7":
      str = "៧";
      
      
      ;
    case "8":
      str = "៨";
      
      
      ;
    case "9":
      str = "៩";
      
      
      ;
  }
  return str;
};
// end convert khmer number

// convert khmer month
const getkhmerMonth = (month) => {
  if ($helpers.nullToVoid(month) == "") return "";
  switch (month) {
    case "01":
      return "មករា";
    case "02":
      return "កុម្ភៈ";
    case "03":
      return "មីនា";
    case "04":
      return "មេសា";
    case "05":
      return "ឧសភា";
    case "06":
      return "មិថុនា";
    case "07":
      return "កក្កដា";
    case "08":
      return "សីហា";
    case "09":
      return "កញ្ញា";
    case "10":
      return "តុលា";
    case "11":
      return "វិច្ឆិកា";
    case "12":
      return "ធ្នូ";
  }
};
// end convert khmer month

// get fulldate convert khmer
const khmerFullDateConvert = (date) => {
  let objDate = moment(date, "YYYYY-MM-DD");
  return `ថ្ងៃទី ${convertToKhNumber(objDate.format("DD"))} ខែ ${getkhmerMonth(
    objDate.format("MM")
  )} ឆ្នាំ ${convertToKhNumber(objDate.format("YYYY"))}`;
};

const khmerOnlyFullDate = (date) => {
  let objDate = moment(date, "YYYYY-MM-DD");
  return `${convertToKhNumber(objDate.format("DD"))} - ${getkhmerMonth(
    objDate.format("MM")
  )} - ${convertToKhNumber(objDate.format("YYYY"))}`;
};
</script>

<style scoped>
/* Add any styles specific to this component */
</style>
