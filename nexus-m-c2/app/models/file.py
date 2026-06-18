from sqlalchemy import Column, Integer, String, DateTime
from app.models.agent import Base
import datetime

class FileModel(Base):
    __tablename__ = "files"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    filename = Column(String, nullable=False)
    source_node = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    downloaded_at = Column(DateTime, default=datetime.datetime.utcnow)