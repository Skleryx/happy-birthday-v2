import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Aurora from './reactbits/Aurora';
import SplitText from './reactbits/SplitText'; // Import SplitText
import GradientText from './reactbits/GradientText';
import InfiniteMenu from './reactbits/InfiniteMenu';

// ... (Data PHOTOS dan RANDOM_FACTS tetap sama)

// TAMBAHKAN DATA DI ATAS FUNCTION APP
const PHOTOS = [
  {
    image: '/helen1.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Kece batt',
    description: 'Ini pas kita pertama kali latian bareng.'
  },
  {
    image: '/helen2.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Cakep bgt!',
    description: 'Potbar cihuuuyyy.'
  },  {
    image: '/helen3.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Candid hahaha',
    description: 'difotoin kak michie.'
  },  {
    image: '/helen4.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Ini juga Candid hehe',
    description: 'Ga inget ini latihan apa.'
  },  {
    image: '/helen5.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Cantik bgt!',
    description: 'CAKEP BANGET ANJIIIIR.'
  },  {
    image: '/helen6.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'Cantik bgt!',
    description: 'PAcarakauuuuu.'
  },  {
    image: '/helen7.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'SASAAKKK',
    description: 'Jalan abis paskah yayyy.'
  }, 
  {
    image: '/helen8.jpg', // Ganti dengan foto di folder public
    link: '#',
    title: 'LUcuuuu',
    description: 'Momoyo ga si iniii.'
  },
  // Tambahkan minimal 4-6 foto agar efek infinite-nya bagus
];

const RANDOM_FACTS = [
  "Inget gak pas kita pertama ketemu? ✨",
  "Kamu orang paling sabar sedunia. ❤️",
  "Selamat ulang tahun Helena Juvanka! Pacarku tersayangg",
  "Kamu lucu banget apalagi kalau lagi ceritain hal yang kamu suka",
  "Aku selalu senang mendengar semua cerita kamuuu",
  "wopyuu hehehehe"
];

export default function App() {
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState<'photos' | 'random'>('photos');

  const audioRef = useRef<HTMLAudioElement | null>(null);

const handleStart = () => {
  if (audioRef.current) {
        audioRef.current.play().catch(err => console.error("Gagal putar musik:", err));
      }
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });

  setStep(step + 1);
};
  return (
    <main className="relative h-screen w-full bg-[#0d0d0d] overflow-hidden font-sans text-white">
      <audio 
          ref={audioRef} 
          src="/palisyo.mp3" 
          loop 
          preload='auto'
      />
      <div className="absolute inset-0 z-0">
        <Aurora colorStops={["#3A29FF", "#FF29B5", "#FF2929"]} blend={0.5} amplitude={1.0} speed={0.5} />
      </div>

      <div className="relative z-10 h-full overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* STEP 1: LANDING PAGE */}
          {step === 1 && (
            <motion.div key="step1" exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center justify-center h-full text-center px-4">
              <SplitText text="HAPPY BIRTHDAY" delay={0.05} className="text-6xl md:text-9xl font-black mb-6 tracking-tighter" />
              <p className='text-white text-2xl mb-6 font-semibold'>Sayaangg ku cintakuuu!!!!</p>
              <button onClick={handleStart} className="px-12 py-5 bg-white/10 backdrop-blur-md border border-white/20 font-bold rounded-full text-xl shadow-2xl hover:bg-white hover:text-black transition-all">
                OPEN GIFT ✨
              </button>
            </motion.div>
          )}

          {/* STEP 2: SAPAAN PERSONAL */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }} className="flex flex-col items-center justify-center h-full text-center px-6">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Halo sayangku, <br />
                <GradientText colors={["#D4145A","#AC1CA5","#FBB03B"]} animationSpeed={8} showBorder={false}>
                  Helena Juvanka
                </GradientText>
              </h2>
              <p className="text-gray-300 text-lg md:text-xl max-w-lg mb-10 italic">
                "Hope all your wishes would be come true at this age."<br />"Just if you dont know that i love you somuch till i couldnt tell you anymore"
              </p>
              <button onClick={handleStart} className="px-12 py-5 bg-white/10 backdrop-blur-md border border-white/20 font-bold rounded-full text-xl hover:bg-white hover:text-black transition-all">
                Wanna see something next??
              </button>
            </motion.div>
          )}

          {/* STEP 3: GALERI & RANDOM THINGS */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} className="max-w-4xl mx-auto pt-20 pb-20 px-6 flex flex-col items-center">
              <h2 className="text-3xl font-bold mb-8">Our Memories & Random Things</h2>
              
              {/* Tombol Tab */}
              <div className="flex bg-white/5 backdrop-blur-xl p-1.5 rounded-2xl mb-12 border border-white/10">
                <button onClick={() => setActiveTab('photos')} className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'photos' ? 'bg-white text-black' : 'text-gray-400'}`}>
                  Foto 📸
                </button>
                <button onClick={() => setActiveTab('random')} className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'random' ? 'bg-white text-black' : 'text-gray-400'}`}>
                  Random 🎲
                </button>
              </div>

              {/* Konten Tab */}
              <div className="w-full h-[500px] relative"> {/* Beri tinggi khusus untuk Infinite Menu */}
      {activeTab === 'photos' ? (
        <div className="w-full h-full overflow-hidden rounded-3xl border border-white/10">
          <InfiniteMenu items={PHOTOS} />
        </div>
      ) : (
        <div className="space-y-4 w-full max-w-2xl mx-auto">
          {RANDOM_FACTS.map((f, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className="bg-white/5 p-6 rounded-2xl border border-white/10 italic text-center"
            >
              "{f}"
            </motion.div>
          ))}
        </div>
      )}
    </div>

              <footer className="mt-20 text-center border-t border-white/10 pt-10 w-full">
                <p className="text-rose-400 font-serif text-2xl italic">Always yours, Wisnu</p>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}