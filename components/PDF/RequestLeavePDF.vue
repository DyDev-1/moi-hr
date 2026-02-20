<template>
    <div></div>
  </template>
  
  <script setup>
  import { ref, watch, onMounted } from "vue";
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
      console.log("Print prop changed:", props.print);
      if (!$helpers.isEmpty(props.item)) {
        generatePdf(props.item);
      }
    }
  });

  const emmit = defineEmits(["close-print"]);
  const spacing = ref("              ");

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
  // generate
  const  generatePdf = async(data) => {
    const imageUrl = new URL('@/assets/images/pdf/moi-logo.png', import.meta.url).href;

// Fetch the image and convert it to base64
const response = await fetch(imageUrl);
const blob = await response.blob();
const reader = new FileReader();

reader.readAsDataURL(blob);
reader.onloadend = () => {
  const base64Image = reader.result;

    const docDefinition = {
      // pageMargins: [30, 25, 40, 25],
      pageSize: 'A4',
          pageMargins: [40, 25,50, 25],

      content: [
        // start header
      {
    columns:[
      // left
         {
          with: '30',
           type: "none",
           margin: [0, 13, 0, 0],
          ol: [
           { 
            text: "រាជរដ្ឋាភិបាលកម្ពុជា",
             font: "moul",
             fontSize: 13
           },
           {
                text: "®ksYgmhaépÞÞ",
                font: "limon",
                fontSize: 23,
                margin: [24, -5, 0, 0],
           },
          { text: "ris", font: 'tacteing', margin: [24, -3, 0, 0], fontSize: 15},
          {
            margin: [50, 0, 0, 0],
            text: applyFontDetection([
            {
              text: "test"
            }
          ])},
          { text: "លេខ :.....................", font: 'khmerOsItalic', margin: [13, -13, 0, 0], fontSize: 13},
          ]
            },

        // center
        {
          with: '40',
          type: "none",
          ol: [
          {
            image: base64Image,
            width: 90,
            height: 90,
          
          },
        {
          margin:[0, 25, 0, 0],
          text: "លិខិតអនុញ្ញាតច្បាប់",
          color: "black",
          font: "moul"
        },
        { text: "3", 
        font: 'tacteing',
         fontSize: 26,
         color: "black"},
          ],

          alignment: 'center'
          
        },
        // right
        {
          type: "none",
          alignment: 'center',
          margin: [10, -10, 0, 0],
          ol: [
          {
          text: "ព្រះរាជាណាចក្រកម្ពុជា",
          font: 'moul',
          fontSize: 13
          },
          {
          text: "ជាតិ សាសនា ព្រះមហក្សត្រ",
          fontSize: 12
          },
          { text: "3", font: 'tacteing', fontSize: 26}
        ]
      }
        ],
        style: "main_header"
   },
  //  end header

        ...PageOne(data, base64Image)        // { text: `Employee Name: ${data.list.name}`, style: 'content' },
  
        // Add more dynamic content based on the data prop here...
      ],
      defaultStyle: {
        font: "khmerOs",
        bold: true,
        fontSize: 11,
      },
      styles:{
        main_header:{
            color: '#19416d'
        }
      }
    };
  
    $pdfMake.createPdf(docDefinition).open();
    emmit("close-print");

  };
  };
  
    // Page One
    const PageOne = (items) => {
    return [
      {
       text:[
            {
              text: 'យោង៖',
              fontSize: 11, font: "moul"
            },
            {
              text: '  -អនុក្រឹត្យលេខ ២១៧ អនក្រប.ក ចុះថ្ងៃទី០២ ខែឧសភា ឆ្នាំ ២០១៣ ស្តីពីរបបស្តីពីការសុំច្បាប់ និង \n'
            }
       ]
      },
      {
        type: "none",
        ol:[
            {
              text: 'ការអនុញ្ញាតច្បាប់ឈប់គ្រប់ប្រភេទ របស់មន្រ្តីរាជការសុីវិល នៃព្រះរាជាណាចក្រកម្ពុជា',
            },
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [80, 0 , 0, 0]
            },
            {
              margin: [0, -13, 0, 0],
              text: 'លិខិត ......................................................................................................................................... \n'
            }
        ],
        margin: [34, 0 , 0, 0],
      },
      {
      text: "ឧបនាយករដ្ឋមន្រ្តី រដ្ឋមន្រ្តីក្រសួងមហាផ្ទៃ",
      fontSize: 12,
      font: "moul",
      alignment: "center",
      margin: [0, 20, 0, 0],
      },
      {
        text: 'សម្រេច \n',
        fontSize: 11, font: "moul",
        alignment: "center"
      },
      {
          type: "none",
          ol: [
            // I
            {
              text: applyFontDetection([{text:'កម្ពុជា'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- អនុញ្ញាតច្បាប់ ឈប់សម្រាកជូន   : ", fontSize: 11, },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },

            // II
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- មុខតំណែងជា                              : ", fontSize: 11 },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },

            // III
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- អង្គភាព                                       : ", fontSize: 11 },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },

            // IV
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- ឈប់សម្រាករយៈពេល               : ", fontSize: 11 },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },

            // V
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- គិតចាប់ពី                                    : ", fontSize: 11 },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },

            // VI
            {
              text: applyFontDetection([{text:'test'}]),
              margin: [20, 0 , 0, 0]
            },
            {
              text: [
                { text: "- ដោយមូលហេតុ                          : ", fontSize: 11 },
                { text: "....................................................................", fontSize: 11 }
              ],
              margin: [0, -13 , 0, 0]
            },
          ],
          alignment: "center",
          margin: [0, 20, 0, 0]
      },
      {
        // List without bullets
        type: 'none',
        ol: [
          {
            text: "ថ្ងៃ .................. ខែ ..................... ឆ្នាំ ................... ព.ស.២៥៦ ...........",
            margin: [0, 0, 0, 0]
          },
          {
            text: "រាជធានីភ្នំពេញ ថ្ងៃទី..ច័ន្ទ... ខែ..តុលា..... ឆ្នាំ ២០២.២.......",
            margin: [0, 10, 0, 0] // Adjust margin as needed
          }
        ],
        margin: [140, 50, 0, 0] // Adjust margin as needed
      },
      {
           text: "ឧបនាយករដ្ឋមន្រ្តី រដ្ឋមន្រ្តីក្រសួងមហាផ្ទៃ",
           font: 'moul',
           alignment: "right",
           margin: [0, 5, 25 ,0]

      },
      {
        columns:[
              {
                type: "none",
          ol: [
          { text: "ចម្លងជូន :", font: "moul",
             decoration: 'underline'
           },
          {
            text:[
              {
                text:"- ទ្រឹស្តីការគណៈរដ្ឋមន្រ្តី \n"
              },
              {
                text:"- ក្រសួងមុខងារសាធារណៈ \n"
              },
              {
                text:"- ខុទ្ធកាល័យសម្តេចមហាបវរធិបតីនាយករដ្ឋមន្រ្តី \n"
              }
            ]
          },
          {
            text: '(ដើម្បីជូនជ្រាប)',
            margin:[30,0,0,0]
          },
          {
            text: 'រដ្ឋបាលរាជធានី/ខេត្ត...............'
          },
          {
            text: '(ដើម្បីមុខការ)',
            margin:[30,0,0,0]
          },
          {
            text: [
              {
                text: "សាមីខ្លួន (ដើម្បីអនុវត្ត)\n"
              },
              {
                text: "ឯកសារ-កាលប្បរត្តិ\n"
              },
            ]
          }
          ],
          fontSize: 9
              } , 
              {
                 text: "អភិសន្តិបណ្ឌិត ស សុខា",
                 font: "moul",
                 alignment: "center",
                 margin:[0,70,0,0]
              }
        ]
        
      }
          
]
  }
  

  </script>
  
  <style scoped>
  /* Add any styles specific to this component */
  </style>
  