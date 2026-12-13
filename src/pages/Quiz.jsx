import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

const questions = [
  { q: 'Pick your ideal weekend plan', options: [
    ['Brunch with friends', 'casual'], ['Gallery or theatre night', 'classic'],
    ['Party till late', 'bold'], ['A wedding or festive event', 'elegant'] ] },
  { q: 'Which colour palette feels most like you?', options: [
    ['Denim blue and white', 'casual'], ['Black, beige and navy', 'classic'],
    ['Red, gold and bright prints', 'bold'], ['Maroon, ivory and champagne', 'elegant'] ] },
  { q: 'Your go-to footwear?', options: [
    ['Clean sneakers', 'casual'], ['Leather loafers', 'classic'],
    ['Statement boots or heels', 'bold'], ['Embellished heels or juttis', 'elegant'] ] },
  { q: 'Which accessory do you never leave without?', options: [
    ['A cap or tote bag', 'casual'], ['A leather watch', 'classic'],
    ['Chunky sunglasses', 'bold'], ['A silk scarf or layered necklace', 'elegant'] ] },
];

const results = {
  casual:  { title: 'The Casual Cool', text: 'Comfort first, always effortless.', link: '/collections', cta: 'Shop Casual Edit' },
  classic: { title: 'The Timeless Classic', text: 'Sharp, polished and made to last.', link: '/men', cta: 'Shop Menswear' },
  bold:    { title: 'The Bold Trendsetter', text: 'You dress to be noticed.', link: '/accessories', cta: 'Shop Accessories' },
  elegant: { title: 'The Elegant Dresser', text: 'Graceful silhouettes for every occasion.', link: '/women', cta: 'Shop Womenswear' },
};

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const pick = (style) => {
    setAnswers([...answers, style]);
    setStep(step + 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
  };

  const done = step >= questions.length;
  let result = null;
  if (done) {
    const tally = {};
    answers.forEach((a) => (tally[a] = (tally[a] || 0) + 1));
    const best = Object.keys(tally).reduce((a, b) => (tally[b] > tally[a] ? b : a));
    result = results[best];
  }

  return (
    <>
      <PageHero title="Find Your Style" subtitle="Answer four quick questions and we'll point you to your look." />
      <main>
        <section className="quiz-box">
          {!done ? (
            <>
              <p className="quiz-progress">Question {step + 1} of {questions.length}</p>
              <h2>{questions[step].q}</h2>
              <div className="quiz-options">
                {questions[step].options.map(([label, style]) => (
                  <button key={label} className="quiz-option" onClick={() => pick(style)}>
                    {label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="quiz-progress">Your result</p>
              <h2>{result.title}</h2>
              <p>{result.text}</p>
              <div className="quiz-actions">
                <Link to={result.link} className="btn-primary">{result.cta}</Link>
                <button className="btn-outline" onClick={restart}>Retake Quiz</button>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}