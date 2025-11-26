import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useParams } from "wouter";
import { getPlantBySlug } from "../../../shared/plantData";

const getBestVoice = (): SpeechSynthesisVoice | null => {
  const voices = window.speechSynthesis.getVoices();
  
  const naturalVoice = voices.find(v => 
    v.lang.startsWith('en') && 
    !v.localService &&
    (v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Premium'))
  );
  if (naturalVoice) return naturalVoice;
  
  const onlineVoice = voices.find(v => v.lang.startsWith('en') && !v.localService);
  if (onlineVoice) return onlineVoice;
  
  const defaultVoice = voices.find(v => v.lang.startsWith('en') && v.default);
  if (defaultVoice) return defaultVoice;
  
  const anyEnglish = voices.find(v => v.lang.startsWith('en'));
  if (anyEnglish) return anyEnglish;
  
  return voices[0] || null;
};

export const PlantDetailInfo = (): JSX.Element => {
  const params = useParams();
  const slug = params.slug as string;
  const plant = getPlantBySlug(slug);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [volume, setVolume] = useState(1);
  const [showVolumePanel, setShowVolumePanel] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Function to start speaking with current volume
  const startSpeaking = useCallback((newVolume: number) => {
    if (!plant) return;

    const textToRead = `${plant.commonName}. ${plant.scientificName}. ${plant.description.replace(/\n\n/g, " ")}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    
    const bestVoice = getBestVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = newVolume;
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  }, [plant]);

  // Handle volume change - restart speech with new volume for real-time adjustment
  const handleVolumeChange = useCallback((newVolume: number) => {
    setVolume(newVolume);
    
    // If currently speaking, restart with new volume so user hears the change
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      // Small delay to ensure cancel completes before restarting
      setTimeout(() => {
        startSpeaking(newVolume);
      }, 50);
    }
  }, [isSpeaking, startSpeaking]);

  const handleSpeak = useCallback(() => {
    if (!plant) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    startSpeaking(volume);
    setShowVolumePanel(true);
  }, [plant, isSpeaking, volume, startSpeaking]);

  if (!plant) {
    return (
      <div className="bg-white relative w-full min-w-[393px] h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[40px] font-bold text-[#7a3628] mb-4">
            Plant Not Found
          </h1>
          <Link href="/">
            <button className="bg-[#b16019] h-[46px] rounded-[30px] px-8 cursor-pointer hover:bg-[#9a5316] transition-colors">
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[20px] text-white">
                Back to Plants
              </span>
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white relative w-full h-[872px] overflow-hidden">
      {/* Background image */}
      <div className="absolute h-[562px] left-0 top-0 w-full">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src={plant.image}
        />
      </div>

      {/* Tree image overlay */}
      <div className="absolute h-[852px] left-[-61px] top-0 w-[500px]">
        <img
          alt={plant.commonName}
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src={plant.image}
        />
      </div>

      {/* Back button with circle background */}
      <Link href={`/plant/${plant.slug}`}>
        <button className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20 bg-white/90 border-0 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md">
          <svg className="w-[14px] h-[14px] text-[#1E1E1E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 19 8 12 15 5"></polyline>
          </svg>
        </button>
      </Link>

      {/* White rounded content section */}
      <div className="absolute bg-white h-[683px] left-0 rounded-t-[25px] top-[189px] w-full" />

      {/* Title */}
      <h1 className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-extrabold leading-normal left-[26px] text-[40px] text-[#7a3628] top-[227px] w-[336px] z-10" style={{ maxHeight: "120px", overflow: "hidden" }}>
        <span>{plant.commonName.toUpperCase()}- </span>
        <span className="italic">{plant.scientificName}</span>
      </h1>

      {/* Audio button */}
      <button 
        onClick={handleSpeak}
        className={`absolute left-[342px] top-[199px] size-[40px] z-10 cursor-pointer bg-transparent border-0 transition-all ${isSpeaking ? "animate-pulse" : ""}`}
        aria-label={isSpeaking ? "Stop reading" : "Read aloud"}
      >
        {isSpeaking ? (
          <svg className="w-full h-full text-[#b16019]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h12v12H6z"/>
          </svg>
        ) : (
          <svg className="w-full h-full text-[#1D1B20]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
        )}
      </button>

      {/* Volume control panel backdrop - appears when audio is playing */}
      {isSpeaking && showVolumePanel && (
        <div 
          className="absolute inset-0 bg-black/40 z-10 cursor-pointer"
          onClick={() => setShowVolumePanel(false)}
        />
      )}

      {/* Volume control panel - appears when audio is playing */}
      {isSpeaking && showVolumePanel && (
        <div 
          className="absolute left-[20px] right-[20px] top-[280px] z-20 bg-white border-2 border-[#b16019] rounded-[20px] p-[25px] shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="[font-family:'Hanken_Grotesk',Helvetica] font-semibold text-black text-[18px] mb-[20px] text-center">
            Volume Control
          </h3>
          <div className="flex flex-col gap-[20px]">
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-full h-[8px] accent-[#b16019] cursor-pointer"
              aria-label="Volume control"
            />
            <div className="text-center">
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-normal text-[#7a3628] text-[40px] font-bold">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <button 
              onClick={handleSpeak}
              className="w-full bg-[#b16019] hover:bg-[#9a5316] transition-colors rounded-[15px] py-[12px] cursor-pointer border-0"
            >
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-medium text-white text-[16px]">
                Stop Reading
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Description text */}
      <div className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-light leading-normal left-[20px] text-[15px] text-black top-[360px] w-[354px] z-10 overflow-y-auto" style={{ maxHeight: "410px" }}>
        {plant.description.split("\n\n").map((paragraph, index) => (
          <p key={index} className="mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      {/* View More Button */}
      <Link href="/">
        <button className="absolute bg-[#b16019] h-[46px] left-[53px] rounded-[30px] top-[790px] w-[272px] z-10 cursor-pointer hover:bg-[#9a5316] transition-colors">
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[20px] text-white">
            View More Trees and Plants
          </span>
        </button>
      </Link>
    </div>
  );
};
