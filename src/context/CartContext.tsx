import React, { createContext, useState } from 'react';
import type { Product, CartProduct } from '../types';
import { readJson, writeJson } from '../utils/storage';

const CART_KEY = import.meta.env.VITE_CART_KEY;

export const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {

  
  // LOAD CART FROM STORAGE

  const [products, setProducts] = useState<CartProduct[]>(() => {
    const stored = readJson<CartProduct[]>(CART_KEY, []);
    return stored;
  });

  // ADD TO CART

  const addToCart = (product: Product) => {

    
    const existingProduct = products.find((product_inp) => product_inp.id === product.id);

    let updatedProducts: CartProduct[] = [];

    if (existingProduct) {
      updatedProducts = products.map((product) => {
        if (product.id === product.id) {
          return {
            ...product,
            quantity: product.quantity + 1,
          };
        }
        return product;
      });
    } else {
      updatedProducts = [
        ...products,
        {
          ...product,
          quantity: 1,
        },
      ];
    }

    setProducts(updatedProducts);
    writeJson(CART_KEY, updatedProducts);
  };


  // INCREASE QUANTITY

  const increase = (id: number) => {
    
    const updatedItems = products.map((product) => {
      if (product.id === id) {
        return {
          ...product,
          quantity: product.quantity + 1,
        };
      }
      return product;
    });

    setProducts(updatedItems);
    writeJson(CART_KEY, updatedItems);
  };


  // DECREASE QUANTITY

  const decrease = (id: number) => {

    const updatedProducts = products
      .map((product) => {
        if (product.id === id) {
          return {
            ...product,
            quantity: product.quantity - 1,
          };
        }
        return product;
      })
      .filter((product) => product.quantity > 0);

    setProducts(updatedProducts);
    writeJson(CART_KEY, updatedProducts);
  };

  
  // REMOVE Product

  const remove = (id: number) => {

    const updatedProducts = products.filter((product) => {
      return product.id !== id;
    });

    setProducts(updatedProducts);
    writeJson(CART_KEY, updatedProducts);
  };

  
  // CLEAR CART

  const clear = () => {
    setProducts([]);
    writeJson(CART_KEY, []);
  };


  // CALCULATE SUBTOTAL

  let subtotal = 0;

  for (let i = 0; i < products.length; i++) {
    subtotal = subtotal + Number(products[i].price) * products[i].quantity;
  }

  
  // CONTEXT VALUE

  const value = {
    products,
    addToCart,
    increase,
    decrease,
    remove,
    clear,
    subtotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};