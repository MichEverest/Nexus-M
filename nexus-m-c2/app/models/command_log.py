from sqlalchemy import Column, Integer, String, Text, DateTime
from app.models.agent import Base
import datetime

class CommandLogModel(Base):
    __tablename__ = "command_logs"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    agent_id = Column(String, index=True, nullable=False)
    command = Column(String, nullable=False)
    output = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)