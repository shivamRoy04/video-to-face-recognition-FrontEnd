// import React, { useState, useRef } from "react";
// import {
//   Upload,
//   Video,
//   User,
//   CheckCircle,
//   XCircle,
//   AlertCircle,
//   Play,
// } from "lucide-react";
// import { uploadVideoAndImage } from "../services/api";

// const VideoFaceRecognition = () => {
//   const [videoFile, setVideoFile] = useState(null);
//   const [referenceImage, setReferenceImage] = useState(null);
//   const [processing, setProcessing] = useState(false);
//   const [results, setResults] = useState(null);
//   const [error, setError] = useState(null);
//   const [progress, setProgress] = useState("");

//   const videoInputRef = useRef(null);
//   const imageInputRef = useRef(null);

//   const handleVideoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type.startsWith("video/")) {
//       setVideoFile(file);
//       setError(null);
//       setResults(null);
//     } else {
//       setError("Please upload a valid video file");
//     }
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type.startsWith("image/")) {
//       setReferenceImage(file);
//       setError(null);
//       setResults(null);
//     } else {
//       setError("Please upload a valid image file");
//     }
//   };

//   const runFaceRecognition = async () => {
//     if (!videoFile || !referenceImage) {
//       setError("Please upload both a video and a reference image");
//       return;
//     }

//     setProcessing(true);
//     setError(null);
//     setProgress("Uploading files and processing on server...");

//     try {
//       const response = await uploadVideoAndImage({
//         videoFile,
//         referenceImage,
//         tolerance: 0.6,
//         frameSkip: 5,
//       });

//       // Map backend response -> frontend state
//       const sampleEmbedding = response.sampleEmbedding || [];

//       setResults({
//         totalFrames: response.totalFrames,
//         facesDetected: response.facesDetected,
//         matches: response.matches,
//         confidence: response.confidence, // 0–1
//         isMatch: response.isMatch,
//         embeddings:
//           sampleEmbedding.length > 0
//             ? [sampleEmbedding.map((v) => Number(v).toFixed(4))]
//             : [[]],
//       });

//       setProgress("");
//     } catch (err) {
//       console.error(err);
//       setError(
//         err.message || "Something went wrong while processing the video"
//       );
//       setResults(null);
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <div className="text-center mb-8">
//             <h1 className="text-4xl font-bold text-gray-800 mb-2">
//               Video Face Recognition System
//             </h1>
//             <p className="text-gray-600">
//               Upload a video and reference image to detect and compare faces
//             </p>
//           </div>

//           {error && (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3">
//               <AlertCircle className="text-red-500" size={20} />
//               <span className="text-red-700">{error}</span>
//             </div>
//           )}

//           <div className="grid md:grid-cols-2 gap-6 mb-8">
//             {/* Video Upload */}
//             <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-400 transition-colors">
//               <input
//                 ref={videoInputRef}
//                 type="file"
//                 accept="video/*"
//                 onChange={handleVideoUpload}
//                 className="hidden"
//               />
//               <button
//                 onClick={() => videoInputRef.current?.click()}
//                 className="w-full flex flex-col items-center gap-3"
//                 type="button"
//               >
//                 <Video className="text-blue-500" size={48} />
//                 <div className="text-center">
//                   <p className="font-semibold text-gray-700">Upload Video</p>
//                   <p className="text-sm text-gray-500 mt-1">
//                     {videoFile
//                       ? videoFile.name
//                       : "Click to select video file"}
//                   </p>
//                 </div>
//               </button>
//             </div>

//             {/* Reference Image Upload */}
//             <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-400 transition-colors">
//               <input
//                 ref={imageInputRef}
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageUpload}
//                 className="hidden"
//               />
//               <button
//                 onClick={() => imageInputRef.current?.click()}
//                 className="w-full flex flex-col items-center gap-3"
//                 type="button"
//               >
//                 <User className="text-green-500" size={48} />
//                 <div className="text-center">
//                   <p className="font-semibold text-gray-700">
//                     Reference Image
//                   </p>
//                   <p className="text-sm text-gray-500 mt-1">
//                     {referenceImage
//                       ? referenceImage.name
//                       : "Click to select reference image"}
//                   </p>
//                 </div>
//               </button>
//             </div>
//           </div>

//           {/* Process Button */}
//           <button
//             onClick={runFaceRecognition}
//             disabled={!videoFile || !referenceImage || processing}
//             className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
//             type="button"
//           >
//             {processing ? (
//               <>
//                 <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
//                 Processing...
//               </>
//             ) : (
//               <>
//                 <Play size={20} />
//                 Start Face Recognition
//               </>
//             )}
//           </button>

//           {/* Progress */}
//           {progress && (
//             <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
//               <p className="text-blue-700 text-center font-medium">
//                 {progress}
//               </p>
//             </div>
//           )}

//           {/* Results */}
//           {results && (
//             <div className="mt-8 space-y-6">
//               <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
//                 <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
//                   {results.isMatch ? (
//                     <CheckCircle className="text-green-500" size={28} />
//                   ) : (
//                     <XCircle className="text-red-500" size={28} />
//                   )}
//                   Recognition Results
//                 </h2>

//                 <div className="grid md:grid-cols-2 gap-4 mb-6">
//                   <div className="bg-white rounded-lg p-4 shadow-sm">
//                     <p className="text-gray-600 text-sm">Total Frames</p>
//                     <p className="text-2xl font-bold text-gray-800">
//                       {results.totalFrames}
//                     </p>
//                   </div>
//                   <div className="bg-white rounded-lg p-4 shadow-sm">
//                     <p className="text-gray-600 text-sm">Faces Detected</p>
//                     <p className="text-2xl font-bold text-blue-600">
//                       {results.facesDetected}
//                     </p>
//                   </div>
//                   <div className="bg-white rounded-lg p-4 shadow-sm">
//                     <p className="text-gray-600 text-sm">Matches Found</p>
//                     <p className="text-2xl font-bold text-green-600">
//                       {results.matches}
//                     </p>
//                   </div>
//                   <div className="bg-white rounded-lg p-4 shadow-sm">
//                     <p className="text-gray-600 text-sm">Confidence Score</p>
//                     <p className="text-2xl font-bold text-purple-600">
//                       {(results.confidence * 100).toFixed(1)}%
//                     </p>
//                   </div>
//                 </div>

//                 <div className="bg-white rounded-lg p-6 shadow-sm">
//                   <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
//                     <div className="w-2 h-2 bg-purple-500 rounded-full" />
//                     Final Verdict
//                   </h3>
//                   <p
//                     className={`text-lg font-semibold ${
//                       results.isMatch ? "text-green-600" : "text-red-600"
//                     }`}
//                   >
//                     {results.isMatch
//                       ? "✓ Person in video MATCHES reference image"
//                       : "✗ Person in video DOES NOT MATCH reference image"}
//                   </p>
//                 </div>
//               </div>

//               {/* Sample Embeddings */}
//               <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
//                 <h3 className="font-semibold text-gray-800 mb-3">
//                   Sample Face Embeddings (128-dimensional)
//                 </h3>
//                 <div className="bg-white rounded-lg p-4 max-h-48 overflow-y-auto">
//                   {results.embeddings &&
//                   results.embeddings[0] &&
//                   results.embeddings[0].length > 0 ? (
//                     <>
//                       <p className="text-xs text-gray-600 font-mono break-all">
//                         [
//                         {results.embeddings[0]
//                           .slice(0, 20)
//                           .join(", ")}
//                         , ...]
//                       </p>
//                       <p className="text-xs text-gray-500 mt-2">
//                         Showing first 20 of 128 dimensions
//                       </p>
//                     </>
//                   ) : (
//                     <p className="text-xs text-gray-500">
//                       No embeddings available (no faces detected).
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Technical Info */}
//           <div className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200">
//             <h3 className="font-semibold text-gray-800 mb-3">
//               System Pipeline
//             </h3>
//             <div className="space-y-2 text-sm text-gray-600">
//               <p>
//                 1. <strong>Frame Extraction:</strong> Video broken into
//                 individual frames
//               </p>
//               <p>
//                 2. <strong>Face Detection:</strong> HOG-based model detects
//                 faces in each frame
//               </p>
//               <p>
//                 3. <strong>Face Alignment:</strong> Faces are cropped and
//                 normalized
//               </p>
//               <p>
//                 4. <strong>Embedding Generation:</strong> Deep model creates
//                 128-D feature vectors
//               </p>
//               <p>
//                 5. <strong>Comparison:</strong> Euclidean distance between
//                 embeddings is computed
//               </p>
//               <p>
//                 6. <strong>Classification:</strong> Threshold-based matching
//                 decision (tolerance = 0.6)
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoFaceRecognition;


import React, { useState, useRef } from "react";
import {
  Video,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  Play,
} from "lucide-react";
import { uploadVideoAndImage } from "../services/api";
import "./VideoFaceRecognition.css"; // 👈 important

const VideoFaceRecognition = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [referenceImage, setReferenceImage] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState("");

  const videoInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      setVideoFile(file);
      setError(null);
      setResults(null);
    } else {
      setError("Please upload a valid video file");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setReferenceImage(file);
      setError(null);
      setResults(null);
    } else {
      setError("Please upload a valid image file");
    }
  };

  const runFaceRecognition = async () => {
    if (!videoFile || !referenceImage) {
      setError("Please upload both a video and a reference image");
      return;
    }

    setProcessing(true);
    setError(null);
    setProgress("Uploading files and processing on server...");

    try {
      const response = await uploadVideoAndImage({
        videoFile,
        referenceImage,
        tolerance: 0.6,
        frameSkip: 5,
      });

      const sampleEmbedding = response.sampleEmbedding || [];

      setResults({
        totalFrames: response.totalFrames,
        facesDetected: response.facesDetected,
        matches: response.matches,
        confidence: response.confidence,
        isMatch: response.isMatch,
        embeddings:
          sampleEmbedding.length > 0
            ? [sampleEmbedding.map((v) => Number(v).toFixed(4))]
            : [[]],
      });

      setProgress("");
    } catch (err) {
      console.error(err);
      setError(
        err.message || "Something went wrong while processing the video"
      );
      setResults(null);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="vfr-page">
      <div className="vfr-wrapper">
        <div className="vfr-card">
          <div className="vfr-header">
            <h1>Video Face Recognition System</h1>
            <p>
              Upload a video and reference image to detect and compare faces in
              real time.
            </p>
          </div>

          {error && (
            <div className="vfr-alert vfr-alert-error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <div className="vfr-upload-grid">
            {/* Video upload */}
            <div className="vfr-upload-card">
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                className="vfr-hidden-input"
              />
              <button
                type="button"
                onClick={() => videoInputRef.current?.click()}
                className="vfr-upload-button"
              >
                <Video size={40} />
                <div className="vfr-upload-text">
                  <p className="vfr-upload-title">Upload Video</p>
                  <p className="vfr-upload-subtitle">
                    {videoFile ? videoFile.name : "Click to select video file"}
                  </p>
                </div>
              </button>
            </div>

            {/* Image upload */}
            <div className="vfr-upload-card">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="vfr-hidden-input"
              />
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="vfr-upload-button"
              >
                <User size={40} />
                <div className="vfr-upload-text">
                  <p className="vfr-upload-title">Reference Image</p>
                  <p className="vfr-upload-subtitle">
                    {referenceImage
                      ? referenceImage.name
                      : "Click to select reference image"}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Start button */}
          <button
            type="button"
            onClick={runFaceRecognition}
            disabled={!videoFile || !referenceImage || processing}
            className={`vfr-primary-btn ${
              (!videoFile || !referenceImage || processing) && "vfr-btn-disabled"
            }`}
          >
            {processing ? (
              <>
                <div className="vfr-spinner" />
                Processing...
              </>
            ) : (
              <>
                <Play size={18} />
                Start Face Recognition
              </>
            )}
          </button>

          {/* Progress */}
          {progress && (
            <div className="vfr-progress">
              <p>{progress}</p>
            </div>
          )}

          {/* Results */}
          {results && (
            <div className="vfr-results-section">
              <div className="vfr-results-card">
                <h2>
                  {results.isMatch ? (
                    <CheckCircle className="vfr-icon-success" size={26} />
                  ) : (
                    <XCircle className="vfr-icon-error" size={26} />
                  )}
                  <span>Recognition Results</span>
                </h2>

                <div className="vfr-metrics-grid">
                  <div className="vfr-metric">
                    <p className="vfr-metric-label">Total Frames</p>
                    <p className="vfr-metric-value">{results.totalFrames}</p>
                  </div>
                  <div className="vfr-metric">
                    <p className="vfr-metric-label">Faces Detected</p>
                    <p className="vfr-metric-value vfr-text-blue">
                      {results.facesDetected}
                    </p>
                  </div>
                  <div className="vfr-metric">
                    <p className="vfr-metric-label">Matches Found</p>
                    <p className="vfr-metric-value vfr-text-green">
                      {results.matches}
                    </p>
                  </div>
                  <div className="vfr-metric">
                    <p className="vfr-metric-label">Confidence Score</p>
                    <p className="vfr-metric-value vfr-text-purple">
                      {(results.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="vfr-verdict-card">
                  <h3>Final Verdict</h3>
                  <p
                    className={
                      results.isMatch ? "vfr-verdict-yes" : "vfr-verdict-no"
                    }
                  >
                    {results.isMatch
                      ? "✓ Person in video MATCHES reference image"
                      : "✗ Person in video DOES NOT MATCH reference image"}
                  </p>
                </div>
              </div>

              {/* Embedding preview */}
              <div className="vfr-embeddings-card">
                <h3>Sample Face Embedding (128-D)</h3>
                <div className="vfr-embeddings-box">
                  {results.embeddings &&
                  results.embeddings[0] &&
                  results.embeddings[0].length > 0 ? (
                    <>
                      <p className="vfr-embeddings-text">
                        [{results.embeddings[0].slice(0, 20).join(", ")}, ...]
                      </p>
                      <p className="vfr-embeddings-note">
                        Showing first 20 of 128 dimensions
                      </p>
                    </>
                  ) : (
                    <p className="vfr-embeddings-note">
                      No embeddings available (no faces detected).
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Pipeline info */}
          <div className="vfr-pipeline-card">
            <h3>System Pipeline</h3>
            <ul>
              <li>
                <span>1. Frame Extraction:</span> Video broken into individual
                frames.
              </li>
              <li>
                <span>2. Face Detection:</span> HOG-based model detects faces in
                each frame.
              </li>
              <li>
                <span>3. Face Alignment:</span> Faces are cropped and
                normalized.
              </li>
              <li>
                <span>4. Embedding Generation:</span> Deep model creates 128-D
                feature vectors.
              </li>
              <li>
                <span>5. Comparison:</span> Euclidean distance between
                embeddings is computed.
              </li>
              <li>
                <span>6. Classification:</span> Threshold-based matching
                decision (tolerance = 0.6).
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoFaceRecognition;
