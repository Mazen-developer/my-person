import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

const messages = [
  "Hey",
  "A message from someone who truly cares about you",
  "Someone who loves you deeply",
  "somaya",
  "habibti",
  "my love",
  "my clone",
  "my soulmate",
  "I LOVE YOU",
  "I miss you every moment",
  "You're a blessing from Allah",
  "You're the love of my life",
  "A gift from heaven to me",
  "I will always stand by your side",
  "You hold my heart forever",
  "Another year of your beautiful life",
  "Celebrating 25 years of strength",
  "25 years of power",
  "25 years of kindness",
  "25 years of pure beauty",
  "25 years of shining",
  "25 years of magic",
  "I hope to celebrate many more birthdays with you",
  "Every day with you feels special",
  "You make my world brighter",
  "Your smile make the world alive",
  "My heart chose you and will always do",
  "Growing old with you is my dream",
  "You are my safe place",
  "Being with you feels like home",
  "I’m grateful for every moment with you",
  "You inspire me to be better",
  "You always care about me",
  "Your smile lights up my world",
  "I dream of our future together",
  "No distance can ever keep me from you",
  "You are my heart’s favorite person",
  "Your voice is my favorite drug",
  "I love the way you laugh",
  "Being with you feels like magic",
  "I cherish your love every day",
  "You are my forever and always",
  "With you, life feels complete",
  "You’re my first thought in the morning and last at night",
  "You always for me",
  "You are my strange addiction",
  "You are my dream come true",
  "Your love is my strength",
  "I fall in love with you more each day",
  "MY SOMAYA",
  "MY SOMAYA"
];

function App() {
  // ✅ Audio مباشرة بدل useSound
  const audio1Ref = useRef(new Audio("/umberla.mp3"));
  const audio2Ref = useRef(new Audio("/song.mp3"));

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [surprise, setSurprise] = useState(false);
  const [show, setShow] = useState(false);

  const { width, height } = useWindowSize();
  const hasPlayedOutro = useRef(false);

  const handleStart = () => {
    setStarted(true);
    // ✅ play() مباشرة على الـ Audio element
    audio1Ref.current.play().catch(console.error);
  };

  useEffect(() => {
    if (!started) return;

    if (index === messages.length - 1) {
      setSurprise(true);
      setShow(true);
      if (!hasPlayedOutro.current) {
        hasPlayedOutro.current = true;
        // ✅ وقف الأول وشغّل الثاني
        audio1Ref.current.pause();
        audio2Ref.current.play().catch(console.error);
      }
      return;
    }

    const fadeOutTimer = setTimeout(() => {
      setFade(false);
      const advanceTimer = setTimeout(() => {
        setIndex((prev) => prev + 1);
        setFade(true);
      }, 500);
      return () => clearTimeout(advanceTimer);
    }, 3000);

    return () => clearTimeout(fadeOutTimer);
  }, [index, started]);

  // ✅ Cleanup لما الـ component يتشال
  useEffect(() => {
    const a1 = audio1Ref.current;
    const a2 = audio2Ref.current;
    return () => {
      a1.pause();
      a2.pause();
    };
  }, []);

  if (!started) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center bg-linear-to-br from-[#ffe2e6] via-[#ffd1da] to-[#ffb6c1]    gap-6">
        <h1 className="text-4xl font-bold text-red-400 animate-bounce">🎂</h1>
        <p className="text-xl font-semibold text-red-300">
          You have a special message...
        </p>
        <button
          onClick={handleStart}
          className="px-8 py-3 bg-red-400 text-white font-bold rounded-full shadow-lg hover:bg-red-500 active:scale-95 transition-all duration-200"
        >
          Open ❤️
        </button>
      </div>
    );
  }

  return (
<div className="w-full h-screen flex flex-col justify-center items-center bg-linear-to-br from-[#ffe2e6] via-[#ffd1da] to-[#ffb6c1]">
      {surprise && <Confetti width={width} height={height} />}
      {surprise && <img className="w-30 " src="ballon1.gif" alt="ballon1"/>}
      
      <div
        className={`text-4xl pb-2 text-center font-bold text-red-400 transition-all duration-500 ${
          surprise ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h1>happy birthday</h1>
      </div>

      <div className="w-96 h-96 flex flex-col justify-center items-center gap-4 bg-white/10 backdrop-blur-lg shadow-2xl rounded-2xl border border-white/20 p-4">
        {show && (
          <img src="/cake.gif" alt="cake" className="w-32 transition-all duration-700" />
        )}
        <h1
          className={`text-2xl text-center font-bold text-red-400 transition-all duration-500 ${
            fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {messages[index]}
        </h1>
      </div>
    </div>
  );
}

export default App;