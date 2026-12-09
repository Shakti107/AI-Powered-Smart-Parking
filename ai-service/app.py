import cv2
import numpy as np
from ultralytics import YOLO
import requests
import time
import threading
import socketio
import json

# Initialize YOLOv8 model
model = YOLO('yolov8n.pt')

# Socket.IO client to communicate with backend
sio = socketio.Client()

class ParkingDetection:
    def __init__(self):
        self.detected_slots = {}
self.slot_mapping = {}
        for row in range(4):
            for col in range(6):
                slot_id = row * 6 + col + 1
                x = 50 + col * 90
                y = 50 + row * 100
                self.slot_mapping[slot_id] = (x, y, x + 80, y + 90)
    
    def detect_cars(self, frame):
        results = model(frame, verbose=False)
        
        cars_detected = []
        for r in results:
            boxes = r.boxes
            if boxes is not None:
                for box in boxes:
                    x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
                    conf = box.conf[0].cpu().numpy()
                    class_id = int(box.cls[0].cpu().numpy())
                    
                    if class_id == 2:  # Car class
                        cars_detected.append({
                            'bbox': [int(x1), int(y1), int(x2), int(y2)],
                            'confidence': float(conf)
                        })
        
        return cars_detected

# Connect to backend
@sio.event
def connect():
    print('✅ Connected to backend WebSocket')

@sio.event
def disconnect():
    print('❌ Disconnected from backend')

def simulate_parking_camera():
    # Simulate camera feed (in real app, use actual RTSP/USB camera)
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        # Fallback to random video or image sequence
        print("Using simulated camera feed")
    
    detector = ParkingDetection()
    
    while True:
        ret, frame = cap.read()
        if not ret:
            # Simulate frame with cars randomly
            frame = np.zeros((480, 640, 3), dtype=np.uint8)
            # Add some visual simulation
        
        cars = detector.detect_cars(frame)
        
# Clear previous detections
        detector.detected_slots = {sid: {'status': 'available', 'confidence': 0, 'timestamp': time.time()} for sid in detector.slot_mapping}
        
        # Map detections to parking slots via bbox overlap
        for car in cars:
            bbox_car = np.array(car['bbox'])
            best_slot = None
            best_overlap = 0
            
            for slot_id, roi in detector.slot_mapping.items():
                roi = np.array(roi)
                # Calculate overlap area
                x1 = max(bbox_car[0], roi[0])
                y1 = max(bbox_car[1], roi[1])
                x2 = min(bbox_car[2], roi[2])
                y2 = min(bbox_car[3], roi[3])
                overlap = max(0, x2 - x1) * max(0, y2 - y1)
                
                if overlap > best_overlap:
                    best_overlap = overlap
                    best_slot = slot_id
            
            if best_slot and best_overlap > 1000:  # Threshold
                detector.detected_slots[best_slot] = {
                    'status': 'occupied',
                    'confidence': min(100, car['confidence'] * 100),
                    'timestamp': time.time()
                }
        
        # Send updates to backend every 2 seconds
        if time.time() % 2 < 0.1:
            sio.emit('ai_detection', {
                'slots': detector.detected_slots,
                'total_cars': len(cars),
                'timestamp': time.time()
            })
        
        # Simulate frame rate
        time.sleep(0.033)  # ~30 FPS
    
    cap.release()

if __name__ == '__main__':
    # Connect to backend
    sio.connect('http://localhost:3001')
    
    # Start detection in background
    detection_thread = threading.Thread(target=simulate_parking_camera, daemon=True)
    detection_thread.start()
    
    print("🤖 AI Parking Detection Service Running...")
    print("📹 Monitoring parking lot...")
    print("🔗 Connected to backend at ws://localhost:3001")
    
    try:
        # Keep main thread alive
        sio.wait()
    except KeyboardInterrupt:
        print("\n👋 Shutting down AI service...")
        sio.disconnect()

