import test from 'node:test';
import assert from 'node:assert/strict';
import { checkArabicText } from '../src/lib/arabicEngine.ts';

const fix = (t) => checkArabicText(t).correctedText;

const corrected = [
  // B01: Arabic punctuation next to words
  ['ذهبت الي المدرسه، ثم عدت', 'ذهبت إلى المدرسة، ثم عدت'],
  ['هل هي المدرسه؟', 'هل هي المدرسة؟'],
  ['انتهت المدرسه؛ ثم عدنا', 'انتهت المدرسة؛ ثم عدنا'],
  ['قال «هاذا» صحيح', 'قال «هذا» صحيح'],
  ['وصل الي، الي', 'وصل إلى، إلى'],
  // B11: space before punctuation
  ['انتهى الدرس .', 'انتهى الدرس.'],
  ['مرحبا بكم , أهلا', 'مرحبا بكم، أهلا'],
  ['هل وصلت ؟', 'هل وصلت؟'],
  // other definite errors
  ['هذا إستخدام جيد', 'هذا استخدام جيد'],
  ['إنشاءالله سنلتقي', 'إن شاء الله سنلتقي'],
  ['لن يذهبون', 'لن يذهبوا'],
  ['شكرأ لك', 'شكراً لك'],
];

const untouched = [
  // B02: confirmed false corrections
  'تم إنشاء الله لنا في أحسن تقويم.',
  'يجب إنشاء الله للكون أن يتأمله الإنسان.',
  'هذا معني بالأمر.',
  'اولي اهتمامك لعملك.',
  'رأيت مدرسه الجديد.',
  'أحب دقه للطبول.',
  // further ambiguous or already correct forms
  'هذا والي المدينة.',
  'حق الغير محفوظ.',
  'دخلت مكتبه صباحا.',
  'حياه بابتسامة.',
  'لم يذهبون إلى هناك؟',
  'لفلان علينا منة.',
  'إستبرق وإستونيا.',
  'شكرا جزيلا.',
  'ألف مبروك',
  'قال: "a, b" ثم سكت',
  'الوقت 10 : 30',
  'انتظرت .. ثم مضيت',
  'سطر أول\n. سطر ثان',
  'قرأت الكتاب، ثم كتبت الملخص.',
  '«هذا مثال» صحيح.',
  'ذَهَبَ الوَلَدُ إِلَى المَدْرَسَةِ.',
];

for (const [input, expected] of corrected) {
  test(`corrects: ${input}`, () => assert.equal(fix(input), expected));
}
for (const input of untouched) {
  test(`leaves unchanged: ${input}`, () => assert.equal(fix(input), input));
}

test('ambiguous forms are still offered as suggestions', () => {
  const { issues } = checkArabicText('تم إنشاء الله لنا. رأيت مدرسه.');
  assert.deepEqual(issues.map((i) => i.confidence), ['medium', 'medium']);
});

test('issue offsets point at the original text and never overlap', () => {
  const text = 'مرحبا , ذهبت الي المدرسه ، هاذا , هو ?';
  const { issues } = checkArabicText(text);
  let end = 0;
  for (const i of issues) {
    assert.equal(text.slice(i.offset, i.offset + i.length), i.originalText);
    assert.ok(i.offset >= end);
    end = i.offset + i.length;
  }
});
