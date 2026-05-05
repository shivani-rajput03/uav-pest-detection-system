from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from database import Base

class ScanResult(Base):
    __tablename__ = "scan_results"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String)
    filename = Column(String)
    status = Column(String)
    class_label = Column(String)
    confidence = Column(Float)
    stress_type = Column(String)
    zone = Column(String)
    recommendation = Column(String)
    gps_lat = Column(Float)
    gps_lon = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)