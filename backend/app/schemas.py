"""Pydantic-модели, которые отдаёт API."""

from pydantic import BaseModel, Field


class Product(BaseModel):
    """Товар в каталоге. Поля — заглушки, менять под требования клиента."""

    id: int
    slug: str
    title: str
    description: str = ""
    price: float = Field(description="Цена в рублях")
    currency: str = "RUB"
    image_url: str | None = None
    in_stock: bool = True


class HealthResponse(BaseModel):
    status: str
    app_env: str
