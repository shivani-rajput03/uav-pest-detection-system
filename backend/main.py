from fastapi import FastAPI, UploadFile, File, Form, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
from models import ScanResult
import os
import uuid
import shutil
from datetime import datetime
from inference import run_inference

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health():
    return {"status": "ok", "mode": "live"}

@app.post("/api/upload")
async def upload(
    files: list[UploadFile] = File(...),
    farm_name: str = Form(...),
    crop_type: str = Form(...)
):
    session_id = str(uuid.uuid4())[:8]
    results = []

    for file in files:
        temp_path = f"temp_{file.filename}"
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        result = run_inference(temp_path)
        os.remove(temp_path)

        db = next(get_db())
        scan = ScanResult(
            session_id=session_id,
            filename=file.filename,
            status=result["status"],
            class_label=result["class_label"],
            confidence=result["confidence"],
            stress_type=result["stress_type"],
            zone=result["zone"],
            recommendation=result["recommendation"],
            gps_lat=result["gps_lat"],
            gps_lon=result["gps_lon"],
            timestamp=datetime.utcnow()
        )
        db.add(scan)
        db.commit()
        db.refresh(scan)

        results.append({
            "id": scan.id,
            "session_id": scan.session_id,
            "filename": scan.filename,
            "status": scan.status,
            "class_label": scan.class_label,
            "confidence": scan.confidence,
            "stress_type": scan.stress_type,
            "zone": scan.zone,
            "recommendation": scan.recommendation,
            "gps_lat": scan.gps_lat,
            "gps_lon": scan.gps_lon,
            "timestamp": scan.timestamp.isoformat()
        })

    return results

@app.get("/api/results")
def get_results(db: Session = Depends(get_db)):
    results = db.query(ScanResult).all()
    return [
        {
            "id": r.id,
            "session_id": r.session_id,
            "filename": r.filename,
            "status": r.status,
            "class_label": r.class_label,
            "confidence": r.confidence,
            "stress_type": r.stress_type,
            "zone": r.zone,
            "recommendation": r.recommendation,
            "gps_lat": r.gps_lat,
            "gps_lon": r.gps_lon,
            "timestamp": r.timestamp.isoformat()
        }
        for r in results
    ]

@app.delete("/api/results")
def delete_results(db: Session = Depends(get_db)):
    db.query(ScanResult).delete()
    db.commit()
    return {"message": "All results cleared"}