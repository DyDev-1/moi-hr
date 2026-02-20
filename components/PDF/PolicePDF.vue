<template>
    <div></div>
  </template>
  
  <script setup>
  import moment from "moment";
  import { ref, reactive, onMounted } from "vue";
  import { useNuxtApp } from "#app";
  const { $pdfMake, $helpers } = useNuxtApp();
  
// icons
const checked = ref('');
const uncheck = ref('');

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
        columnGap: 2, alignment: 'justify'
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
              { text: "ក្រសួងមហាផ្ទៃ \n", fontSize: 11, font: "moul" },
              { text: "អគ្គនាយកដ្ឋានបច្ចេកវិទ្យាឌីជីថល\n", fontSize: 11, font: "moul" },
              { text: "និងផ្សព្វផ្សាយអប់រំ\n", fontSize: 10, font: "moul"  },
              { text: "naykdæan>>>>>>>>>>>>>>>>>>>\n", fontSize: 20, font: "limon"  },
              { text: "3", fontSize: 20, font: "tacteing"  },
            ],
            alignment: "center",
            margin: [0, 30, 0, 0],
          },
          {
            type: "none",
            ol: [
              { text: "ព្រះរាជាណាចក្រកម្ពុជា", fontSize: 12, font: "moul" },
              { text: `ជាតិ សាសនា ព្រះមហាក្សត្រ`, fontSize: 11, font: "moul" },
              { text: "3", fontSize: 20, font: "tacteing"  },
              "                    ",
              "                    ",
              { text: "ជីវប្រវត្តិមន្រ្តីនគរបាលជាតិ", fontSize: 12, font: "moul" },
              { text: "ris", fontSize: 12, font: 'tacteing'},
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
            margin: [0, 0, 14, 0], // Add margin to separate from other content if needed
          },
        ],
        color: "#0057a9"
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
        { text: "test", margin: paddingColumn }
      ]);
    };
  
    return [
      // I
      {
        stack: [
          {
            text: "១    - ពត៏មានផ្ទាល់ខ្លួន",
            fontSize: 10,
            font: "moul",
            margin: [0, 0, 0, 0],
          },
          {
            type: "none",
            ol: [
              {
                text: applyFontDetection([
                  { text: "នាម និងគោត្តនាម    ៖.................................. ", fontSize: 10 },
                //   { text: ` ${data.info_persional.full_name} `, fontSize: 10, },
                  { text: " អក្សរឡាតាំង៖................................ ", fontSize: 10 },
                  { text: " អត្តលេខ៖...................................\n ", fontSize: 10 },
                //   { text: ` ${data.info_persional.eng_name} `, fontSize: 10 },
                  { text: "\t\t\t\t\t\t\t\tភេទ៖ ប្រុស ", fontSize: 10 },
                  {
                    text: uncheck.value,
                    font: 'fontello'
                  },
                  { text: " ស្រី ", fontSize: 10 },
                  {
                    text: checked.value,
                    font: 'fontello'
                  }
                ]),
              },
              {
                text: applyFontDetection([
                  { text: " ថ្ងៃខែឆ្នាំកំណើត        ៖ កើតថ្ងៃទី", fontSize: 10 },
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
                  { text: " ទីកន្លែងកំណេីត        ៖ ", fontSize: 10 },
                  { text: " ភូមិ តេស ឃុំ/សង្កាត់ តេស ស្រុក/ខណ្ឌ តេស ខេត្ត/រាជធានី តេស ", fontSize: 10 },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: "ឋានន្តរស័ក្តិ               ៖", fontSize: 10 },
                  { text: "....................................................................................................................................\n ", fontSize: 10 },
                  { text: "\t\t\t\t\t\t\t\tលេខឯកសារ៖", fontSize: 10 },
                  { 
                    text: "ចុះថ្ងៃទី: ..........................................ខែ.........................ឆ្នាំ............................", 
                    fontSize: 10 
                  },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: "មុខតំណែង              ៖", fontSize: 10 },
                  { text: ".........................................................................................................................\n ", fontSize: 10 },
                  { text: "\t\t\t\t\t\t\t\tលេខឯកសារ៖", fontSize: 10 },
                  { 
                    text: "ចុះថ្ងៃទី: .................................ខែ.........................ឆ្នាំ...............................", 
                    fontSize: 10 
                  },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: "អាស័យដ្ឋានបច្ចុប្បន្ន ៖", fontSize: 10 },
                  { text: "ផ្លូវលេខ..................ផ្ទះលេខ..............ភូមិ........................ឃុំ/សង្កាត់.................................\n ", fontSize: 10 },
                  { text: "\t\t\t\t\t\t\t\tស្រុក/ខណ្ឌ........................................ខេត្ត/រាជធានី.......................................", fontSize: 10 }
                ]),
              },
              {
                text: applyFontDetection([
                  { text: " លេខទូរស័ព្ទ            ៖ ", fontSize: 10 },
                  {
                    text: `${convertToKhNumber(data.info_persional.num_phone)}`,
                    fontSize: 10,
                  },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: " ប្រភេទឈាម           ៖ ", fontSize: 10 },
                  {
                    text: "A+",
                    fontSize: 10,
                  },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: " ប្រើប្រាស់យានយន្តនគរបាល ៖ រថយន្តម៉ាក៖...............................................ស្លាកលេខ៖ ..........................", fontSize: 10 },
                ]),
              },
              {
                text: applyFontDetection([
                  { text: " ប្រើប្រាស់អាវុធ       ៖ ប្រភេទអាវុធ៖..................................ម៉ាកអាវុធ៖........................ លេខអាវុធ៖...................", fontSize: 10 },
                ]),
              },
            ],
            alignment: "left",
            margin: [0, 8, 0, 0], // Adjust the margin to position the text inside the rectangle
          },
        ],
      },
  

      // II
      {
        text: "២- កម្រិតវប្បធម៏ចុងក្រោយ",
        fontSize: 10,
        font: "moul",
        margin: [0, 10, 0, 0],
      },
      {
        stack: [
          {
            columns:[
          {
            text: [
             {
                text:uncheck.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្របឋមភូមិ"
              }
            ],
            
          },
          {
            text: [
              {
                text:uncheck.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្របរិញ្ញាបត្ររង"
              }
            ]
          },
          {
            text: [
              {
                text:uncheck.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្រថ្នាក់អនុបណ្ឌិត"
              }
            ]
          },
          
         
         ]
          },
          {
            columns:[
          {
            text: [
             {
                text:uncheck.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្រទុតិយភូមិ"
              }
            ],
            
          },
          {
            text: [
              {
                text:checked.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្របរិញ្ញាបត្រ"
              }
            ]
          },
          {
            text: [
              {
                text:uncheck.value,
                font: 'fontello'
              },
              {
                text: " សញ្ញាបត្រថ្នាក់បណ្ឌិត"
              }
            ]
          },
         ]
          },
        ],
        fontSize: 10,
        margin:[20, 0, 0, 0]
      },

      // III
      {
        text: [
          {
            text:"៣- ចំណេះដឹងភាសារបរទេស៖",
            font: "moul"
          },
          {
            text:"...............................................................",
          }
        ],
        fontSize: 10,
        margin: [0, 10, 0, 0],
      },

      // IV
      {
        text:[
          {text: "៤- កម្រិតបណ្តុះបណ្តាលវិជ្ជាជីវះ៖ ",
           fontSize: 10,
            font: "moul"
          },
          {text: "(សូមរៀបរាប់វគ្គបណ្តុះបណ្តាល និងថ្ងៃ ខែ ឆ្នាំដែលបានសិក្សាកន្លងមក)",
           fontSize: 10,
          }
          ],
        margin: [0, 10, 0, 0],
      },
      {
        style: "tableExample",
        color: "#444",
        table: {
          widths: [100, 100, 145, 145],
          body: [
            [
              {
                text: "កាលបរិច្ឆេទ",
                style: 'header',
                alignment: "center",
                margin: padding
              },
              { 
                text: "រយះពេលសិក្សា",
               style: 'header',
               alignment: "center",
               margin: padding
               },
              {
                text: "ជំនាញនៃវគ្គបណ្តុះបណ្តាល",
                style: 'header',
                alignment: "center",
                margin: padding
              },
              {
                text: "គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល",
                style: 'header',
                alignment: "center",
                margin: padding
              },
              
            ],
            [
            ...emptyrows()
            ],
          ],
        },
  
        // គ
        margin: [5, 10, 0, 0],
      },

      // V
      {
        text:[
          {text: "៥- ការលើកសរសើរ៖ ",
           fontSize: 10,
            font: "moul"
          },
          {text: "(លិខិតសរសើរ-ប័ណ្ណសរសើរ-ឥស្សរិយយស) ",
           fontSize: 10,
          }
          ],
        margin: [0, 10, 0, 0],
      },
      {
        style: "tableExample",
        color: "#444",
        table: {
          widths: [100, 120, 280],
          body: [
            [
              {
                text: "លេខ",
                style: 'header',
                alignment: "center",
                margin: padding
              },
              { 
                text: "ថ្ងៃ ខែ ឆ្នាំ",
               style: 'header',
               alignment: "center",
               margin: padding
               },
              {
                text: "ការលើកសរសើរ",
                style: 'header',
                alignment: "center",
                margin: padding
              }
              
            ],
            [
            { text: "តេស", margin: paddingColumn },
            { text: "តេស", margin: paddingColumn },
            { text: "តេស", margin: paddingColumn },
            ],
          ],
        },
  
        margin: [5, 10, 0, 0],
      },

      // VI
      {
        pageBreak: 'before',
        stack: [
            // VI
          {
            text: "៦- ប្រវត្តិការងារ",
            fontSize: 10,
            font: "moul",
            margin: [0, 10, 0, 0]
          },
          {
            type: "none",
            ol: [
              {
                text: [
                  {
                    text: "- ថ្ងៃ ខែ ឆ្នាំចូលបម្រើការងារក្នុងក្របខណ្ឌរដ្ឋ: ",
                    fontSize: 10,
                  },
                  {
                    text: `${khmerFullDateConvert(data.exp_history_work.work_history.date_into_state)}`,
                    fontSize: 10
                  },
                ],
              },
              {
                text: [
                  {
                    text: "- ថ្ងៃ ខែ ឆ្នាំចូលបម្រើការងារក្នុងក្របខណ្ឌនគរបាលជាតិ: ",
                    fontSize: 10,
                  },
                  {
                    text: `${khmerFullDateConvert(data.exp_history_work.work_history.date_into_state)}`,
                    fontSize: 10
                  },
                ],
              },
              {
                text: [
                  {
                    text: "- ឋានន្តរស័ក្តិ់      :",
                    fontSize: 10,
                  },
                  {
                    text: '............................',
                    fontSize: 10
                  },
                ],
              },
              {
                text: [
                  {
                    text: "- មុខតំណែង      :",
                    fontSize: 10,
                  },
                  {
                    text: '............................',
                    fontSize: 10
                  },
                ],
              },
              {
                text: [
                  {
                    text: "- អង្គភាព             :",
                    fontSize: 10,
                  },
                  {
                    text: '............................',
                    fontSize: 10
                  },
                ],
              },
              {
                text: [
                  {
                    text: "សូមរៀបរាប់អំពីសកម្មភាពការងារ និងមុខតំណែងបានទទូលកន្លងមក(ឆ្នាំ...........ដល់បច្ចុប្បន្ន)",
                    fontSize: 10,
                  }
                ],
              }
  
            ],
            alignment: "left",
            margin: [0, 10, 0, 10], // Adjust the margin to position the text inside the rectangle
          },
          //
          {
            style: "tableExample",
            color: "#444",
            table: {
              widths: [140, 200, 143],
              headerRows: 2,
              body: [
                // start-header
                [
                  {
                    text: "កាលបរិច្ឆេទ",
                    alignment: "left",
                    margin: padding,
                  },
                 
                  {
                    text: "សកម្មភាពការងារ និងមុខតំណែង\nដែលធ្លាប់ទទួលបាន",
                    alignment: "center",
                    margin: padding,
                    rowSpan: 2,
                  },
                  {
                    text: "នាយកដ្ឋាន-អង្គភាព",
                    alignment: "center",
                    margin: padding,
                    rowSpan: 2,
                  }
                ],
                [
                {
                    text: "ពីថៃ្ង ខែ ឆ្នាំ ដល់ ថ្ងៃ ខែ ឆ្នាំ",
                    alignment: "left",
                    margin: padding,
                  },
                  {},
                  {}
                ],
                // end-header
                [
                { text: "តេស", margin: paddingColumn },
                { text: "តេស", margin: paddingColumn },
                { text: "តេស", margin: paddingColumn },
                ],
                [
                { text: "តេស", margin: paddingColumn },
                { text: "តេស", margin: paddingColumn },
                { text: "តេស", margin: paddingColumn },
                ],
                ]
            },
            margin: [15, 0, 0, 0],
          },
          {
            text: [
              {
                text: "៧- ព័ត៏មានគ្រួសារ៖ ",
                font: "moul",
              },
              {
                text: "មាន  ",
                font: "moul",
              },
              {
                text: checked.value,
                font: "fontello",
              },
              {
                text: "លីវ  ",
                font: "moul",
              },
              {
                text: uncheck.value,
                font: "fontello",
              }
            ],
            fontSize: 10,
            margin: [0, 10, 0, 0],
           
          },

          {
            type: "none",
            ol: [
                  {
                    text:[
                      {text:"ក- ប្រពន្ធ ឬ ប្តីឈ្មោះ ......................................រស់ "},
                      {
                        text: checked.value,
                        font: "fontello"
                      },
                      {
                        text: " ស្លាប់ "
                      },
                      {
                        text: uncheck.value,
                        font: "fontello"
                      },
                      {
                        text: " ថ្ងៃខែឆ្នាំកំណើត................................................................"
                      },
                      ],
                      margin: [-20, 0, 0, 0],
                  },
                  {
                    text: "-ទីកន្លែងកំណើត............................................................................................................"
                  },
                  {
                    text: "-មុខរបរបច្ចុប្បន្ន.............................................................លេខទូស័ព្ទ..........................................."
                  },
                  {
                    text: "-អាស័យដ្ឋានបច្ចុប្បន្ន៖............................................................................................."
                  },
                  {
                    text: "ខ- មានកូនចំនួន៖...................................នាក់, ស្រី....................នាក់, ប្រុស...............នាក់",
                    margin: [-20, 0, 0, 0],
                  },
                  {
                    text: "១-ឈ្មោះ...............................ភេទ.................ថ្ងៃខែឆ្នាំកំណើត........................មុខរបរ..........................."
                  },
                  {
                    text: "២-ឈ្មោះ...............................ភេទ.................ថ្ងៃខែឆ្នាំកំណើត........................មុខរបរ..........................."
                  },
                  // father
                  {
                    text:[
                      {text:"គ- ឪពុកបង្កើតឈ្មោះ......................................ថ្ងៃខែឆ្នាំកំណើត..............................រស់"},
                      {
                        text: checked.value,
                        font: "fontello"
                      },
                      {
                        text: " ស្លាប់ "
                      },
                      {
                        text: uncheck.value,
                        font: "fontello"
                      }
                      ],
                      margin: [-20, 0, 0, 0],
                  },
                  {
                    text: "-ទីកន្លែងកំណើត..............................................................................................."
                  },
                  {
                    text: "-មុខរបរបច្ចុប្បន្ន......................................................លេខទូស័ព្ទ....................................."
                  },
                  {
                    text: "-អាស័យដ្ឋានបច្ចុប្បន្ន៖.................................................................................."
                  },
                  // mother
                  {
                    text:[
                      {text:"ឃ- ម្តាយបង្កើតឈ្មោះ..........................................ថ្ងៃខែឆ្នាំកំណើត.................................រស់"},
                      {
                        text: checked.value,
                        font: "fontello"
                      },
                      {
                        text: " ស្លាប់ "
                      },
                      {
                        text: uncheck.value,
                        font: "fontello"
                      }
                      ],
                      margin: [-20, 0, 0, 0],
                  },
                  {
                    text: "-ទីកន្លែងកំណើត...................................................................."
                  },
                  {
                    text: "-មុខរបរបច្ចុប្បន្ន...................................លេខទូស័ព្ទ....................................."
                  },
                  {
                    text: "-អាស័យដ្ឋានបច្ចុប្បន្ន៖................................................................."
                  },
                  {
                    text: "ខ្ញុំ/នាងខ្ញុំ សូមធានាអះអាងចំពោះមុខច្បាប់ថា សេចក្តីរាយការណ៍ក្នុងជីវប្រវត្តិនេះ សុទ្ធតែពិតប្រាកដទាំងអស់។",
                    margin: [10, 0, 0, 0],
                  },
                  {
                    text: "ថ្ងៃ......................ខែ...............ឆ្នាំរោង ឆស័ក ព.ស ២៥៦៨",
                  },
                  {
                    text: "រាជធានីភ្នំពេញ ថ្ងៃទី....................ខែ.............ឆ្នាំ២០២៤",
                  },
                  {
                    text: "ហត្ថលេខា និងឈ្មោះសាមីខ្លួន",
                  },
                  {
                    columns:[
                      {
                        stack:[
                        {
                          text: "(សេចក្តីបញ្ជាក់របស់ប្រធានអង្គភាព)",
                        },
                        {
                          text: "...................................................",
                        },
                        {
                          text: "........................................................",
                        },
                        {
                          text: "ថ្ងៃ........................ខែ.................ឆ្នាំរោង ឆស័ក ព.ស.២៥៦៨"
                        },
                        {
                          text: "ប្រធាននាយកដ្ឋាន",
                           font:'moul'
                        },                   
                        ],
                        alignment:'center'
                      },
                      {
                        stack:[
                        {
                          text: "ថ្ងៃ2..............ខែ..........ឆ្នាំរោង ឆស័ក ព.ស ២៥៦៨",
                        },
                        {
                          text: "រាជធានីភ្នំពេញ ថ្ងៃទី.........ខែ.........ឆ្នាំ២០២៤",
                        },
                        {
                          text: "ហត្ថលេខា និងឈ្មោះសាមីខ្លួន",
                          font:'moul'
                        }
                        ],
                        alignment:'right' 
                      }
                    ],
                    margin: [0, 20, 0, 0],
                  }
                ],
                fontSize: 10
              },
              
            ],
            alignment: "left",
            margin: [0, 8, 0, 0], // Adjust the margin to position the text inside the rectangle
          }
    ]
  }
  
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
        lang === "ENG" ? "publicSan" : text.font === "moul" ? "moul" : text.font === "fontello" ? "fontello" : "khmerOs";
      return { ...text, font: font };
    });
  };
  
  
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
        break;
      case "1":
        str = "១";
        break;
      case "2":
        str = "២";
        break;
      case "3":
        str = "៣";
        break;
      case "4":
        str = "៤";
        break;
      case "5":
        str = "៥";
        break;
      case "6":
        str = "៦";
        break;
      case "7":
        str = "៧";
        break;
      case "8":
        str = "៨";
        break;
      case "9":
        str = "៩";
        break;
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
  