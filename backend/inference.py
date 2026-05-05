import os
import random
from pathlib import Path

MODEL_PATH = Path(__file__).parent.parent / "model" / "best.pt"

CLASS_MAP = {
    "Brown Plant Hopper": {
        "zone": "RED",
        "stress_type": "Biotic",
        "recommendation": "Spray immediately. Brown Plant Hopper infestation detected."
    },
    "Rice Gall Midge": {
        "zone": "RED",
        "stress_type": "Biotic",
        "recommendation": "Spray immediately. Gall Midge causes deadheart — act fast."
    },
    "Rice Leaf Hopper": {
        "zone": "YELLOW",
        "stress_type": "Biotic",
        "recommendation": "Inspect this zone. Leaf Hopper can spread viral disease."
    },
    "Rice Leaf Roller": {
        "zone": "YELLOW",
        "stress_type": "Biotic",
        "recommendation": "Monitor closely. Leaf Roller damage detected."
    },
    "Stem Borer": {
        "zone": "RED",
        "stress_type": "Biotic",
        "recommendation": "Spray immediately. Stem Borer detected — high yield loss risk."
    }
}

def get_random_gps():
    lat = round(random.uniform(17.20, 17.40), 6)
    lon = round(random.uniform(76.70, 76.90), 6)
    return lat, lon

def run_inference(image_path: str) -> dict:
    lat, lon = get_random_gps()

    if MODEL_PATH.exists():
        try:
            from ultralytics import YOLO
            model = YOLO(str(MODEL_PATH))
            results = model(image_path, conf=0.5)[0]

            if results.boxes and len(results.boxes) > 0:
                best_idx = results.boxes.conf.argmax().item()
                class_idx = int(results.boxes.cls[best_idx].item())
                confidence = float(results.boxes.conf[best_idx].item())
                class_name = model.names[class_idx]

                info = CLASS_MAP.get(class_name, {
                    "zone": "YELLOW",
                    "stress_type": "Biotic",
                    "recommendation": "Pest detected. Inspect this zone."
                })

                return {
                    "status": "Diseased",
                    "class_label": class_name,
                    "confidence": round(confidence, 4),
                    "stress_type": info["stress_type"],
                    "zone": info["zone"],
                    "recommendation": info["recommendation"],
                    "gps_lat": lat,
                    "gps_lon": lon
                }
            else:
                return {
                    "status": "Healthy",
                    "class_label": "No Detection",
                    "confidence": 0.0,
                    "stress_type": "None",
                    "zone": "GREEN",
                    "recommendation": "No pest detected. Crop appears healthy.",
                    "gps_lat": lat,
                    "gps_lon": lon
                }

        except Exception as e:
            print(f"[inference] Real model failed: {e}, falling back to demo")

    # Demo fallback
    from model.demo_model import run_demo_inference
    return run_demo_inference(image_path)