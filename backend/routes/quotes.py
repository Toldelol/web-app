from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from models.quote import Quote as QuoteModel
from schemas.quote import Quote, QuoteCreate, QuoteUpdate
from app import get_db

router = APIRouter()

@router.post("/", response_model=Quote, status_code=status.HTTP_201_CREATED)
def create_quote(quote: QuoteCreate, db: Session = Depends(get_db)):
    db_quote = QuoteModel(**quote.model_dump())
    db.add(db_quote)
    db.commit()
    db.refresh(db_quote)
    return db_quote

@router.get("/", response_model=List[Quote])
def get_all_quotes(db: Session = Depends(get_db)):
    return db.query(QuoteModel).all()

@router.get("/{quote_id}", response_model=Quote)
def get_quote(quote_id: int, db: Session = Depends(get_db)):
    quote = db.query(QuoteModel).filter(QuoteModel.id == quote_id).first()
    if quote is None:
        raise HTTPException(status_code=404, detail="Quote not found")
    return quote

@router.put("/{quote_id}", response_model=Quote)
def update_quote(quote_id: int, quote_update: QuoteUpdate, db: Session = Depends(get_db)):
    db_quote = db.query(QuoteModel).filter(QuoteModel.id == quote_id).first()
    if db_quote is None:
        raise HTTPException(status_code=404, detail="Quote not found")
    
    update_data = quote_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_quote, key, value)
    
    db.commit()
    db.refresh(db_quote)
    return db_quote

@router.delete("/{quote_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_quote(quote_id: int, db: Session = Depends(get_db)):
    db_quote = db.query(QuoteModel).filter(QuoteModel.id == quote_id).first()
    if db_quote is None:
        raise HTTPException(status_code=404, detail="Quote not found")
    
    db.delete(db_quote)
    db.commit()
    return None