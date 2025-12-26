// src/services/api.js
export async function uploadVideoAndImage({ videoFile, referenceImage, tolerance = 0.6, frameSkip = 5 }) {
  const formData = new FormData();
  formData.append("video", videoFile);
  formData.append("reference_image", referenceImage);
  formData.append("tolerance", tolerance);
  formData.append("frame_skip", frameSkip);

  const res = await fetch("http://localhost:8000/api/recognize", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Server error");
  }

  return res.json();
}
