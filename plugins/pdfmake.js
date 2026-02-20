import pdfMake from 'pdfmake/build/pdfmake' // Import pdfMake

export default defineNuxtPlugin(async (nuxtApp) => {
  try {
    // Fetch the base64 content of the font file
    const moulFont = await fetch('/moul-regular.base64.txt');
    const khmerOsFont = await fetch('/khmer_os.base64.txt');
    const khmerOsItalicFont = await fetch('/khmeros_italic.base64.txt');
    const publicSanFont = await fetch('/public-san-regular.base64.txt');
    const tacteing = await fetch('/tacteing.base64.txt');
    const limonFont = await fetch('/limon.base64.txt');
    const fontello = await fetch('/fontello.base64.txt');
    const moulRegularBase64 = await moulFont.text();
    const khmerOsBase64 = await khmerOsFont.text();
    const khmerOsItalicBase64 = await khmerOsItalicFont.text();
    const publicSan64 = await publicSanFont.text();
    const tacteingBase64 = await tacteing.text();
    const limonBase64 = await limonFont.text();
    const fontelloBase64 = await fontello.text();

    // Extend the existing virtual file system (vfs) of pdfMake
    pdfMake.vfs = {
      ...pdfMake.vfs,
      'moul-regular.ttf': moulRegularBase64, // Add the custom font to vfs
      'khmer-os.ttf' : khmerOsBase64,
      'khmeros-italic.ttf' : khmerOsItalicBase64,
      'publicsan-regular.ttf' : publicSan64,
      'tacteing.ttf' : tacteingBase64,
      'limon.ttf' : limonBase64,
      'fontello.ttf' : fontelloBase64
    };

    // Register custom fonts in pdfMake
    pdfMake.fonts = {
      ...pdfMake.fonts,
      moul: {
        normal: 'moul-regular.ttf',
        bold: 'moul-regular.ttf',
        italics: 'moul-regular.ttf',
        bolditalics: 'moul-regular.ttf',
      },
      khmerOs: {
        normal: 'khmer-os.ttf',
        bold: 'khmer-os.ttf',
        italics: 'khmer-os.ttf',
        bolditalics: 'khmer-os.ttf',
    },
    khmerOsItalic: {
        normal: 'khmeros-italic.ttf',
        bold: 'khmeros-italic.ttf',
        italics: 'khmeros-italic.ttf',
        bolditalics: 'khmeros-italic.ttf',
    },
    publicSan: {
        normal: 'publicsan-regular.ttf',
        bold: 'publicsan-regular.ttf',
        italics: 'publicsan-regular.ttf',
        bolditalics: 'publicsan-regular.ttf',
    },
    tacteing: {
        normal: 'tacteing.ttf',
        bold: 'tacteing.ttf',
        italics: 'tacteing.ttf',
        bolditalics: 'tacteing.ttf',
    },
    limon: {
        normal: 'limon.ttf',
        bold: 'limon.ttf',
        italics: 'limon.ttf',
        bolditalics: 'limon.ttf',
    },
    fontello: {
        normal: 'fontello.ttf',
        bold: 'fontello.ttf',
        italics: 'fontello.ttf',
        bolditalics: 'fontello.ttf',
    }
    };
    
    // Provide pdfMake globally to the Nuxt app
    nuxtApp.provide('pdfMake', pdfMake);
  } catch (error) {
    console.error('Error loading font:', error);
  }
});
