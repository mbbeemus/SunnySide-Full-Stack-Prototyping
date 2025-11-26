import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";

interface PlantLog {
  id: string;
  image: string;
  description: string;
  dateTime: string;
}

export const LogPlants = (): JSX.Element => {
  const [logs, setLogs] = useState<PlantLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const savedLogs = localStorage.getItem("plantLogs");
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("plantLogs", JSON.stringify(logs));
  }, [logs]);

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCamera(true);
    } catch (err) {
      alert("Unable to access camera. Please check permissions.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        setImage(canvas.toDataURL("image/jpeg"));
      }
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const handleSubmit = () => {
    if (!description.trim()) {
      alert("Please add a description.");
      return;
    }

    const newLog: PlantLog = {
      id: Date.now().toString(),
      image: image || "",
      description: description.trim(),
      dateTime: new Date().toLocaleString(),
    };

    setLogs([newLog, ...logs]);
    setImage(null);
    setDescription("");
    setShowForm(false);
  };

  const resetForm = () => {
    setImage(null);
    setDescription("");
    setShowForm(false);
    stopCamera();
  };

  return (
    <div className="bg-white relative w-full min-h-screen flex flex-col pb-[20px]">
      {/* Back button */}
      <Link href="/">
        <button className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20 bg-[#f5f5f5] border-0 rounded-full flex items-center justify-center hover:bg-[#e5e5e5] transition-colors shadow-md">
          <svg className="w-[14px] h-[14px] text-[#1E1E1E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 19 8 12 15 5"></polyline>
          </svg>
        </button>
      </Link>

      {/* Title */}
      <h1 className="[font-family:'Afacad',Helvetica] font-bold text-[#7a3628] text-[40px] text-center pt-[80px] mb-[20px]">
        Plant Log
      </h1>

      {/* New Log Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="mx-auto mb-[30px] bg-[#99AAB1] hover:bg-[#7a8a92] transition-colors rounded-[15px] px-[30px] py-[12px] cursor-pointer border-0"
        >
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px]">
            + New Plant Log
          </span>
        </button>
      )}

      {/* New Log Form */}
      {showForm && (
        <div className="mx-[20px] mb-[30px] p-[20px] bg-[#f9f9f9] rounded-[15px]">
          <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-semibold text-black text-[20px] mb-[20px]">
            Create New Log
          </h2>

          {/* Image Section */}
          <p className="[font-family:'Hanken_Grotesk',Helvetica] font-medium text-black text-[16px] mb-[10px]">
            Upload or take an image of the plant:
          </p>

          {showCamera ? (
            <div className="mb-[20px]">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-[200px] object-cover rounded-[10px] mb-[10px]"
              />
              <div className="flex gap-[10px]">
                <button
                  onClick={capturePhoto}
                  className="flex-1 bg-[#B16019] hover:bg-[#9a5316] transition-colors rounded-[10px] py-[10px] cursor-pointer border-0"
                >
                  <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[14px]">
                    Capture
                  </span>
                </button>
                <button
                  onClick={stopCamera}
                  className="flex-1 bg-[#666] hover:bg-[#555] transition-colors rounded-[10px] py-[10px] cursor-pointer border-0"
                >
                  <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[14px]">
                    Cancel
                  </span>
                </button>
              </div>
            </div>
          ) : image ? (
            <div className="mb-[20px]">
              <img 
                src={image} 
                alt="Selected plant" 
                className="w-full h-[200px] object-cover rounded-[10px] mb-[10px]"
              />
              <button
                onClick={() => setImage(null)}
                className="w-full bg-[#666] hover:bg-[#555] transition-colors rounded-[10px] py-[10px] cursor-pointer border-0"
              >
                <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[14px]">
                  Remove Image
                </span>
              </button>
            </div>
          ) : (
            <div className="flex gap-[10px] mb-[20px]">
              <button
                onClick={handleUpload}
                className="flex-1 bg-[#B16019] hover:bg-[#9a5316] transition-colors rounded-[10px] py-[12px] cursor-pointer border-0"
              >
                <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[14px]">
                  Upload Photo
                </span>
              </button>
              <button
                onClick={startCamera}
                className="flex-1 bg-[#99AAB1] hover:bg-[#7a8a92] transition-colors rounded-[10px] py-[12px] cursor-pointer border-0"
              >
                <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[14px]">
                  Take Photo
                </span>
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Description */}
          <p className="[font-family:'Hanken_Grotesk',Helvetica] font-medium text-black text-[16px] mb-[10px]">
            Describe the plant:
          </p>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter a description of the plant you found..."
            className="w-full h-[120px] p-[15px] border border-[#ccc] rounded-[10px] resize-none [font-family:'Hanken_Grotesk',Helvetica] text-[14px] mb-[20px]"
          />

          {/* Submit and Cancel */}
          <div className="flex gap-[10px]">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-[#B16019] hover:bg-[#9a5316] transition-colors rounded-[10px] py-[12px] cursor-pointer border-0"
            >
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-medium text-white text-[16px]">
                Submit
              </span>
            </button>
            <button
              onClick={resetForm}
              className="flex-1 bg-[#666] hover:bg-[#555] transition-colors rounded-[10px] py-[12px] cursor-pointer border-0"
            >
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px]">
                Cancel
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Past Logs */}
      <div className="mx-[20px]">
        <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-semibold text-black text-[20px] mb-[15px]">
          Past Logs
        </h2>

        {logs.length === 0 ? (
          <p className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-[#666] text-[14px] text-center py-[40px]">
            No plant logs yet. Create your first log!
          </p>
        ) : (
          <div className="flex flex-col gap-[15px]">
            {logs.map((log) => (
              <Link key={log.id} href={`/log/${log.id}`}>
                <div 
                  className="flex gap-[15px] p-[15px] bg-[#f9f9f9] rounded-[15px] cursor-pointer hover:bg-[#f0f0f0] transition-colors"
                >
                  {log.image ? (
                    <img 
                      src={log.image} 
                      alt="Plant" 
                      className="w-[80px] h-[80px] object-cover rounded-[10px] flex-shrink-0"
                    />
                  ) : (
                    <div className="w-[80px] h-[80px] bg-[#e5e5e5] rounded-[10px] flex-shrink-0 flex items-center justify-center">
                      <svg className="w-[30px] h-[30px] text-[#999]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="[font-family:'Hanken_Grotesk',Helvetica] font-normal text-black text-[14px] mb-[8px] line-clamp-2">
                      {log.description}
                    </p>
                    <p className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-[#666] text-[12px]">
                      {log.dateTime}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
