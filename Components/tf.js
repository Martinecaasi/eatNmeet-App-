import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-react-native';

// Initialize TensorFlow
export async function initTensorFlow() {
  await tf.ready();
}
