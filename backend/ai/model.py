import tensorflow as tf
import numpy as np
from tensorflow.keras.preprocessing import image


MODEL = tf.keras.models.load_model('waste_model.h5')
CLASSES = ['Recyclable', 'Organic', 'Hazardous', 'Non-recyclable']


def predict_waste(img_path):
img = image.load_img(img_path, target_size=(224,224))
img = image.img_to_array(img)/255.0
img = np.expand_dims(img, axis=0)
preds = MODEL.predict(img)
return CLASSES[np.argmax(preds)]