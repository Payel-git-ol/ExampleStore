"""Демо-товары.

Настоящий каталог появится, когда будут известны товары клиента:
этот модуль заменяется на слой работы с БД.
"""

from app.schemas import Product

SAMPLE_PRODUCTS: list[Product] = [
    Product(
        id=1,
        slug="sample-product-1",
        title="Товар 1",
        description="Заглушка карточки товара. Описание появится позже.",
        price=1200.0,
    ),
    Product(
        id=2,
        slug="sample-product-2",
        title="Товар 2",
        description="Заглушка карточки товара. Описание появится позже.",
        price=2900.0,
    ),
    Product(
        id=3,
        slug="sample-product-3",
        title="Товар 3",
        description="Заглушка карточки товара. Описание появится позже.",
        price=4500.0,
    ),
    Product(
        id=4,
        slug="sample-product-4",
        title="Товар 4",
        description="Заглушка карточки товара. Описание появится позже.",
        price=790.0,
        in_stock=False,
    ),
]
