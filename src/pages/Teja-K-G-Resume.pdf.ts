import { PDFDocument, PDFName, PDFString, PageSizes, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { contact, education, experience, resumeSummary, resumeCredentials } from '../data/career';

// Static, selectable text. Fail a build if an edit no longer fits the one-page layout.
export async function GET() {
  const pdf = await PDFDocument.create();
  pdf.setTitle('Teja K G | Strategic Sourcing Leader');
  pdf.setAuthor('Teja K G');
  pdf.setSubject('Global sourcing, category management and supplier development');
  const page = pdf.addPage(PageSizes.A4);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.045, 0.135, 0.25);
  const blue = rgb(0.07, 0.28, 0.56);
  const body = rgb(0.145, 0.2, 0.27);
  const rule = rgb(0.78, 0.83, 0.9);
  const left = 37, right = page.getWidth() - left;
  let y = page.getHeight() - 49;
  function line(text: string, size: number, font: PDFFont = regular, color = body, x = left) {
    if (x + font.widthOfTextAtSize(text, size) > right + 0.01) throw Error('Résumé text exceeds margin: ' + text);
    page.drawText(text, {x, y, size, font, color});
  }
  function paragraph(text: string, indent = 0) {
    const size = 10.7;
    let row = '';
    for (const word of text.split(' ')) {
      const next = row ? row + ' ' + word : word;
      if (regular.widthOfTextAtSize(next, size) > right - left - indent) {
        line(row, size, regular, body, left + indent);
        y -= 14;
        row = word;
      } else row = next;
    }
    line(row, size, regular, body, left + indent);
    y -= 14;
  }
  function heading(text: string) {
    y -= 8;
    line(text, 10.5, bold, blue);
    const x = left + bold.widthOfTextAtSize(text, 10.5) + 12;
    page.drawLine({start: {x, y: y+3}, end: {x:right, y:y+3}, color:rule, thickness:0.8});
    y -= 19;
  }
  line('Teja K G', 26, bold, ink);
  y -= 21;
  line('Strategic Sourcing Leader  |  GE HealthCare', 13, bold, blue);
  y -= 18;
  let x = left;
  for (const [label, url] of [[contact.location, ''], [contact.email, 'mailto:' + contact.email],
    ['linkedin.com/in/tejakg', contact.linkedin], ['teja.gowlla.in', contact.website]]) {
    const w = regular.widthOfTextAtSize(label, 10);
    line(label, 10, regular, url ? blue : body, x);
    if (url) {
      const annot = pdf.context.obj({Type: 'Annot', Subtype: 'Link', Rect: [x, y-2, x+w, y+10],
        Border: [0,0,0], A: {Type: 'Action', S: PDFName.of('URI'), URI: PDFString.of(url)}});
      page.node.addAnnot(pdf.context.register(annot));
    }
    x += w+21;
  }
  y -= 24;
  paragraph(resumeSummary);
  heading('EXPERIENCE');
  for (const role of experience) {
    const periodX = right - regular.widthOfTextAtSize(role.period, 10);
    if (left + bold.widthOfTextAtSize(role.role, 11.5) + 12 > periodX) throw Error('Job title exceeds space');
    line(role.role, 11.5, bold, ink);
    line(role.period, 10, regular, body, periodX);
    y -= 14;
    line(role.company + '  |  ' + role.location, 10.2, bold, blue);
    y -= 15;
    for (const step of role.progression ?? []) {
      const dateX = right - regular.widthOfTextAtSize(step.dates, 10);
      if (left + bold.widthOfTextAtSize(step.title, 10.2) + 12 > dateX) throw Error('Progression exceeds space');
      line(step.title, 10.2, bold, body);
      line(step.dates, 10, regular, body, dateX);
      y -= 14;
    }
    if (role.progression) y -= 4;
    for (const b of role.bullets) {
      line('•', 10, bold, blue, left + 1);
      paragraph(b, 12);
      y -= 2;
    }
    y -= 11;
  }
  heading('EDUCATION AND CREDENTIALS');
  line(education.degree, 11.5, bold, ink);
  y -= 15;
  line([education.institution, education.location, education.year].join('  |  '), 10.4);
  y -= 17;
  paragraph(resumeCredentials);
  if (y < 28) throw Error('Résumé exceeds one A4 page, last baseline ' + y);
  return new Response(await pdf.save(), {headers: {'Content-Type': 'application/pdf'}});
}
