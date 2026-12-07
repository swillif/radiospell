import type { Metadata } from 'next';
import { ALL_ALPHABETS, NATO } from '@/data/alphabets';
export const metadata: Metadata = {
  alternates: { canonical: 'https://radiospell.com/spanish-phonetic-alphabet/' },
  title: 'Spanish Phonetic Alphabet — Antonio Barcelona Carmen',
  description: 'The Spanish spelling alphabet: Antonio, Barcelona, Carmen, Dolores. Complete A-Z with NATO comparison.',
  keywords: 'Spanish phonetic alphabet, Spanish spelling alphabet, alfabeto fonetico espanol',
};
export default function SpanishPage() {
  const alpha = ALL_ALPHABETS['SPANISH'];
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Spanish Phonetic Alphabet</h1>
      <p className="text-gray-500 mb-6">Used in Spain and Spanish-speaking countries for domestic communication.</p>
      <div className="border rounded-lg overflow-hidden mb-8">
        <table className="w-full text-sm"><thead><tr className="bg-gray-50 border-b"><th className="text-left py-2 px-4 font-semibold w-16">Letter</th><th className="text-left py-2 px-4 font-semibold">Spanish</th><th className="text-left py-2 px-4 font-semibold text-gray-400">NATO</th></tr></thead>
          <tbody>{Object.entries(alpha.letters).map(([l,w])=><tr key={l} className="border-b border-gray-100"><td className="py-2 px-4 font-mono text-lg font-bold text-amber-600">{l}</td><td className="py-2 px-4 font-semibold">{w}</td><td className="py-2 px-4 text-gray-400">{NATO[l]}</td></tr>)}</tbody>
        </table>
      </div>
      <h2 className="text-xl font-bold mb-3">About This Alphabet</h2>
      <p className="text-gray-600 leading-relaxed mb-4">The Spanish alphabet mixes personal names and Spanish cities — Antonio, Barcelona, Carmen, Dolores, Enrique. Spanish was one of the three ICAO working languages used to test NATO code words, ensuring all 26 NATO words are recognizable to Spanish speakers. For aviation and international communication, Spain and Latin American countries use NATO.</p>
      <h2 className="text-xl font-bold mb-3">How Spanish Speakers Spell Out Loud</h2>
      <p className="text-gray-600 leading-relaxed mb-4">In Spanish you say the letter, then <em>de</em>, then the word: &quot;B de Barcelona, A de Antonio.&quot; <em>De</em> works like &quot;as in&quot; in English. To spell the surname Vázquez over the phone, you would say: &quot;V de Valencia, A de Antonio con acento, Z de Zamora, Q de Querido, U de Ulises, E de Enrique, Z de Zamora.&quot; Saying <em>con acento</em> (or <em>con tilde</em>) right after a letter tells the listener it carries an accent mark.</p>
      <h2 className="text-xl font-bold mb-3">Letters That Trip People Up</h2>
      <ul className="list-disc pl-6 text-gray-600 leading-relaxed mb-4 space-y-2">
        <li><strong>B and V:</strong> they sound the same in Spanish, which is why the code words matter most here. Many people also call them <em>be</em> and <em>uve</em> to keep them apart.</li>
        <li><strong>H:</strong> it is silent, so a name like Hernández is easy to write down without it. Always spell the H out.</li>
        <li><strong>Ñ:</strong> it is a separate letter, not an N. The table above has no code word for it, so say <em>eñe</em> (or &quot;N with a tilde&quot;) and ask the listener to read it back.</li>
        <li><strong>CH and LL:</strong> older guides list them as single letters, but the Real Academia Española has counted each as two letters since 2010. Spell them as C-H and L-L.</li>
        <li><strong>G and J:</strong> before E or I, G sounds like J, so Gerona and José start with the same sound. Names like Gerardo and Jiménez almost always need spelling.</li>
      </ul>
      <h2 className="text-xl font-bold mb-3">Spanish Words or NATO?</h2>
      <p className="text-gray-600 leading-relaxed mb-4">Use the Spanish words when you are spelling to someone in Spain who is not trained in radio procedure, such as a hotel desk, a pharmacy or a customer service line. They are the words that person grew up hearing. If you are not sure which system the listener knows, use NATO: it was designed to be understood by Spanish speakers, and anyone who works in aviation, shipping or the military will know it.</p>
      <div className="border-t pt-6 flex flex-wrap gap-3">
        <a href="/" className="text-sm bg-gray-100 px-3 py-1.5 rounded hover:bg-gray-200">Converter</a>
        <a href="/french-phonetic-alphabet/" className="text-sm bg-gray-100 px-3 py-1.5 rounded hover:bg-gray-200">French Alphabet</a>
        <a href="/german-phonetic-alphabet/" className="text-sm bg-gray-100 px-3 py-1.5 rounded hover:bg-gray-200">German Alphabet</a>
      </div>
    </article>
  );
}
