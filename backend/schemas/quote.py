from pydantic import BaseModel
from typing import Optional

class QuoteBase(BaseModel):
    text: str
    author: str
    origin: str
    category: Optional[str] = None
    year: Optional[str] = None          # ÄNDRAT från int till str

class QuoteCreate(QuoteBase):
    pass

class QuoteUpdate(BaseModel):
    text: Optional[str] = None
    author: Optional[str] = None
    origin: Optional[str] = None
    category: Optional[str] = None
    year: Optional[str] = None          # ÄNDRAT från int till str

class Quote(QuoteBase):
    id: int

    class Config:
        from_attributes = True