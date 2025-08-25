import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import './FaceDetection.css';

const FaceDetection = ({ onMoodDetected }) => {
  const videoRef = useRef();
  const canvasRef = useRef();
  const [modelsLoaded, setModelsLoaded] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      await faceapi.tf.setBackend('cpu');
      console.log('Attempting to load face-api.js models...');
      const MODEL_URL = '/models'; // Use relative path directly
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
        console.log('Face-api.js models loaded successfully.');
      } catch (error) {
        console.error('Error loading face-api.js models:', error);
      }
    };
    loadModels();
  }, []);

  useEffect(() => {
    if (modelsLoaded) {
      startVideo();
    }
  }, [modelsLoaded]);

  const startVideo = () => {
    console.log('Attempting to start video stream...');
    navigator.mediaDevices.getUserMedia({ video: {} })
      .then(stream => {
        videoRef.current.srcObject = stream;
        console.log('Video stream started.');
      })
      .catch(err => console.error('Error accessing webcam:', err));
  };

  const handleVideoPlay = () => {
    console.log('Video playing, starting detection interval...');
    setInterval(async () => {
      try {
        if (videoRef.current && canvasRef.current) {
          const detections = await faceapi.detectAllFaces(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.2 })
          ).withFaceLandmarks().withFaceExpressions();

          console.log('Detections:', detections);

          const displaySize = { width: videoRef.current.width, height: videoRef.current.height };
          faceapi.matchDimensions(canvasRef.current, displaySize);
          const resizedDetections = faceapi.resizeResults(detections, displaySize);

          canvasRef.current.getContext('2d').clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
          faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);
          faceapi.draw.drawFaceExpressions(canvasRef.current, resizedDetections);

          if (resizedDetections.length > 0) {
            const expressions = resizedDetections[0].expressions;
            const mood = getMoodFromExpressions(expressions);
            onMoodDetected(mood);
          }
        }
      } catch (error) {
        console.error('Error in face detection interval:', error);
      }
    }, 1000);
  };

  const getMoodFromExpressions = (expressions) => {
    const sortedExpressions = Object.keys(expressions).sort((a, b) => expressions[b] - expressions[a]);
    const dominantExpression = sortedExpressions[0];

    switch (dominantExpression) {
      case 'happy':
        return 'Happy';
      case 'sad':
        return 'Sad';
      case 'angry':
        return 'Energetic'; // Mapping angry to energetic for song selection
      case 'surprised':
        return 'Energetic'; // Mapping surprised to energetic
      case 'neutral':
        return 'Calm';
      default:
        return 'Calm';
    }
  };

  return (
    <div className="face-detection-container">
      {!modelsLoaded && <p>Loading facial recognition models...</p>}
      <video ref={videoRef} autoPlay muted onPlay={handleVideoPlay} width="640" height="480" style={{ display: modelsLoaded ? 'block' : 'none' }}></video>
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0 }}></canvas>
    </div>
  );
};

export default FaceDetection;