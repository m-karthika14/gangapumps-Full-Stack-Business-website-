import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { useAuth } from './useAuth';

// ---------------------- Interfaces ----------------------

export interface Product {
  _id: string;
  name: string;
  category: string;
  brand: string;
  useCase: string;
  shortDescription: string;
  description: string;
  image: string;
  features: string[];
  slug?: string;
}

export interface Review {
  _id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Lead {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  productOfInterest?: string;
  type: 'popup' | 'estimate'; // ✅ fixed here
  createdAt: string;
}

interface DataContextType {
  products: Product[];
  reviews: Review[];
  leads: Lead[];
  addProduct: (product: Omit<Product, '_id'>) => Promise<void>;
  updateProduct: (id: string, product: Omit<Product, '_id'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addReview: (review: Omit<Review, '_id' | 'date'>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  addLead: (lead: Omit<Lead, '_id' | 'createdAt'>) => Promise<void>; // ✅ accepts full payload including type
  deleteLead: (id: string) => Promise<void>;
  refetchAll: () => Promise<void>;
}

// ---------------------- Context Setup ----------------------

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

const BASE_URL = API_BASE_URL;

const slugify = (s: string) =>
  s
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');


// ---------------------- Provider ----------------------

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);

  const { adminKey } = useAuth();
  const adminHeaders = () => ({ headers: { 'x-admin-key': adminKey ?? '' } });

  // Public data only. Products and reviews load independently so one failure doesn't blank the other.
  const fetchAll = async () => {
    const [productRes, reviewRes] = await Promise.allSettled([
      axios.get(`${BASE_URL}/products`),
      axios.get(`${BASE_URL}/reviews`),
    ]);

    if (productRes.status === 'fulfilled' && Array.isArray(productRes.value.data)) {
      const rawProducts: Product[] = productRes.value.data;
      setProducts(rawProducts.map((p) => ({ ...p, slug: p.name ? slugify(p.name) : p._id })));
    } else if (productRes.status === 'rejected') {
      console.error('Failed to load products', productRes.reason);
    }

    if (reviewRes.status === 'fulfilled' && Array.isArray(reviewRes.value.data)) {
      setReviews(reviewRes.value.data);
    } else if (reviewRes.status === 'rejected') {
      console.error('Failed to load reviews', reviewRes.reason);
    }
  };

  // Public pages use the catalogue files and Google reviews, so the backend is only
  // contacted from the admin area (no failed requests for visitors while it is offline).
  useEffect(() => {
    if (adminKey) fetchAll();
  }, [adminKey]);

  // Leads contain customer contact details: only fetched for a verified admin.
  useEffect(() => {
    if (!adminKey) {
      setLeads([]);
      return;
    }
    axios
      .get(`${BASE_URL}/leads`, { headers: { 'x-admin-key': adminKey } })
      .then((res) => setLeads(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error('Failed to load leads', err));
  }, [adminKey]);

  // ---------------------- Product Methods ----------------------

  const addProduct = async (product: Omit<Product, '_id'>) => {
    const res = await axios.post(`${BASE_URL}/products`, product, adminHeaders());

    const created = res.data as Product;
    const slug = created.name ? slugify(created.name) : created._id;
    setProducts(prev => [...prev, { ...created, slug }]);
  };

  const updateProduct = async (id: string, product: Omit<Product, '_id'>) => {
    const res = await axios.put(`${BASE_URL}/products/${id}`, product, adminHeaders());
    const updated = res.data as Product;
    const slug = updated.name ? slugify(updated.name) : updated._id;
    setProducts(prev => prev.map(p => (p._id === id ? { ...updated, slug } : p)));
  };

  const deleteProduct = async (id: string) => {
    await axios.delete(`${BASE_URL}/products/${id}`, adminHeaders());
    setProducts(prev => prev.filter(p => p._id !== id));
  };

  // ---------------------- Review Methods ----------------------

  const addReview = async (review: Omit<Review, '_id' | 'date'>) => {
    const res = await axios.post(`${BASE_URL}/reviews`, review);
    setReviews(prev => [...prev, res.data]);
  };

  const deleteReview = async (id: string) => {
    await axios.delete(`${BASE_URL}/reviews/${id}`, adminHeaders());
    setReviews(prev => prev.filter(r => r._id !== id));
  };

  // ---------------------- Lead Methods (Backend Connected) ----------------------

  const addLead = async (lead: Omit<Lead, '_id' | 'createdAt'>) => {
    await axios.post(`${BASE_URL}/leads`, lead);
  };

  const deleteLead = async (id: string) => {
    await axios.delete(`${BASE_URL}/leads/${id}`, adminHeaders());
    setLeads(prev => prev.filter(l => l._id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        products,
        reviews,
        leads,
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        deleteReview,
        addLead,
        deleteLead,
        refetchAll: fetchAll
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
