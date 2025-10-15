import React from "react";

type ProductListProps = {
    children: React.ReactNode;
};

const productList = ({ children }: ProductListProps) => {
    return (
        <div>
            <h1>Lista de produtos</h1>
            <ul>
                {children}
            </ul>
        </div>
    )
}

export default productList;
