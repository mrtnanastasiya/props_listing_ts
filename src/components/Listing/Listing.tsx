import React from 'react';

interface MainImage {
  url_570xN?: string;
}

interface ListingItem {
  listing_id: number;
  url: string;
  MainImage?: MainImage;
  title?: string; 
  currency_code: string;
  price: string;
  quantity: number;
}

interface ListingProps {
  items: ListingItem[];
}

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  const formatPrice = (price: string, currencyCode: string): string => {
    const parsedPrice = parseFloat(price);
    const formattedPrice = parsedPrice.toFixed(2);

    switch (currencyCode) {
      case 'USD':
        return `$${formattedPrice}`;
      case 'EUR':
        return `€${formattedPrice}`;
      default:
        return `${formattedPrice} ${currencyCode}`;
    }
  };

  const getQuantityClass = (quantity: number): string => {
    if (quantity <= 10) return 'level-low';
    if (quantity <= 20) return 'level-medium';
    return 'level-high';
  };

  const truncateTitle = (title: string | undefined | null, maxLength: number = 50): string => {
    if (!title) return 'Без названия';

    if (title.length <= maxLength) return title;

    return title.slice(0, maxLength) + '…';
  };

  return (
    <div className="item-list">
      {items.map((item) => (
        <div className="item" key={item.listing_id}>
          <div className="item-image">
            {item.MainImage?.url_570xN ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.MainImage.url_570xN}
                  alt={item.title || 'Изображение товара'}
                  loading="lazy"
                />
              </a>
            ) : (
              <div className="no-image">Нет изображения</div>
            )}
          </div>
          <div className="item-details">
            <p className="item-title">
              {truncateTitle(item.title)}
            </p>
            <p className="item-price">
              {formatPrice(item.price, item.currency_code)}
            </p>
            <p className={`item-quantity ${getQuantityClass(item.quantity)}`}>
              {item.quantity} left
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listing;