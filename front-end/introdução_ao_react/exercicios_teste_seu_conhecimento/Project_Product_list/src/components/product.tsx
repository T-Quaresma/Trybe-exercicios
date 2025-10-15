type productProps = {
    productInfo: {
        name: string;
        price: number;
        imageUrl: string;
    };
};

const product = ({ productInfo }: productProps) => {
    const { name, price, imageUrl } = productInfo;
    return (
        <li>
            {name}
            {price}
            <img src={imageUrl} alt={name} style={{
                width: '150px',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '8px',
            }} />
        </li>
    )

}

export default product;