import random

def run_demo_inference(image_path):
    classes = [
        "healthy_crop",
        "pest_damaged_leaf",
        "discolouration_zone",
        "wilting_zone",
        "large_pest_cluster"
    ]

    class_label = random.choice(classes)
    confidence = round(random.uniform(0.55, 0.97), 2)

    if class_label == "healthy_crop":
        zone = "GREEN"
        status = "Healthy"
        stress_type = "None"
        recommendation = "No action needed. Crop is healthy."
    elif confidence >= 0.80:
        zone = "RED"
        status = "Diseased"
        stress_type = "Biotic" if class_label in ["pest_damaged_leaf", "large_pest_cluster"] else "Abiotic"
        recommendation = "Spray immediately. High-confidence pest damage detected in this zone."
    else:
        zone = "YELLOW"
        status = "At Risk"
        stress_type = "Biotic" if class_label in ["pest_damaged_leaf", "large_pest_cluster"] else "Abiotic"
        recommendation = "Inspect this section. Moderate stress indicators present."

    gps_lat = round(random.uniform(17.20, 17.40), 6)
    gps_lon = round(random.uniform(76.70, 76.90), 6)

    return {
        "class_label": class_label,
        "confidence": confidence,
        "status": status,
        "zone": zone,
        "stress_type": stress_type,
        "recommendation": recommendation,
        "gps_lat": gps_lat,
        "gps_lon": gps_lon
    }