"""Каталог товаров."""

from fastapi import APIRouter, HTTPException

from app.sample_data import SAMPLE_PRODUCTS
from app.schemas import Product

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=list[Product])
def list_products() -> list[Product]:
    """Список товаров. Пока отдаёт демо-данные."""
    return SAMPLE_PRODUCTS


@router.get("/{slug}", response_model=Product)
def get_product(slug: str) -> Product:
    """Один товар по slug."""
    for product in SAMPLE_PRODUCTS:
        if product.slug == slug:
            return product
    raise HTTPException(status_code=404, detail="Товар не найден")
