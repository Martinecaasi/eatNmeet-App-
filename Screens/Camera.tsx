import { CameraView, useCameraPermissions, CameraProps, } from 'expo-camera';
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View,Image, Dimensions } from 'react-native';
import React from 'react';


const { width, height } = Dimensions.get('window');

export default function Selfie() {
  const [facing, setFacing] = useState<CameraProps["facing"]>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);

  const [uri, setUri] = useState<string | undefined>('');

  if (!permission) {
    return <View />;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to use the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  const takePic = async () => {
    const photo = await cameraRef.current?.takePictureAsync({});
    
    setUri(photo?.uri)
    console.log(JSON.stringify(photo));
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.takePic} onPress={() => { takePic(); console.log("Capture") }} />
        </View>
      </CameraView>
      <Image source={{ uri: uri }} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    width: width,
    height: height,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  takePic: {
    height: 50,
    width: 50,
    backgroundColor: 'white',
    borderRadius: 50,
    alignSelf: 'flex-end',
    marginHorizontal: '5%',
  },
  image: {
    width: width,
    height: height / 2,
    resizeMode: 'contain',
  },
});