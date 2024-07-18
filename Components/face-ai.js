import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Text, Button, Image } from 'react-native';
import { Camera } from 'expo-camera';
import * as faceapi from 'face-api.js';
import { initTensorFlow } from './tf';

const App = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [initialized, setInitialized] = useState(false);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();

    const loadModels = async () => {
      await initTensorFlow();
      await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
      await faceapi.nets.faceLandmark68Net.loadFromUri('/models');
      await faceapi.nets.faceRecognitionNet.loadFromUri('/models');
      setInitialized(true);
    };

    loadModels();
  }, []);

  const captureHandle = async () => {
    if (cameraRef.current && initialized) {
      const photo = await cameraRef.current.takePictureAsync({ base64: true });
      const img = new Image();
      img.src = `data:image/jpg;base64,${photo.base64}`;

      img.onload = async () => {
        const detections = await faceapi.detectAllFaces(img, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withFaceDescriptors();

        console.log(detections);
      };
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={Camera.Constants.Type.front} ref={cameraRef} />
      <Button title="Capture" onPress={captureHandle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
});

export default App;
